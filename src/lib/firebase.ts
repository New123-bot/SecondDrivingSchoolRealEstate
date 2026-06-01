import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc,
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  limit, 
  getDocFromServer,
  Timestamp,
  where
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { 
  drivingServices as defaultDrivingServices, 
  drivingPackages as defaultDrivingPackages, 
  instructors as defaultInstructors, 
  drivingFAQs as defaultDrivingFaqs, 
  properties as defaultProperties, 
  realEstateServices as defaultRealEstateServices, 
  neighborhoods as defaultNeighborhoods, 
  drivingFAQs as defaultRealEstateFaqs, // will dual as starting points
  testimonials as defaultTestimonials
} from '../data';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Validation check on boot
async function validateFirebaseConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Firebase connection verified successfully.');
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration or network status.");
    }
  }
}
validateFirebaseConnection();

// Structured Firestore error logger as requested by skill
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error Captured:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Wrapper CRUD helpers with built-in schema compliance and error trapping
export async function getDocuments(collectionPath: string, sortingField?: string) {
  try {
    const colRef = collection(db, collectionPath);
    const q = sortingField ? query(colRef, orderBy(sortingField, 'asc')) : colRef;
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    return handleFirestoreError(err, OperationType.LIST, collectionPath);
  }
}

export async function getDocument(collectionPath: string, docId: string) {
  try {
    const r = doc(db, collectionPath, docId);
    const snap = await getDoc(r);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
    return null;
  } catch (err) {
    return handleFirestoreError(err, OperationType.GET, `${collectionPath}/${docId}`);
  }
}

export async function setDocument(collectionPath: string, docId: string, data: any) {
  try {
    const r = doc(db, collectionPath, docId);
    await setDoc(r, { ...data, updatedAt: Timestamp.now() }, { merge: true });
    return { id: docId, ...data };
  } catch (err) {
    return handleFirestoreError(err, OperationType.WRITE, `${collectionPath}/${docId}`);
  }
}

export async function createDocument(collectionPath: string, data: any) {
  try {
    const colRef = collection(db, collectionPath);
    const docRef = await addDoc(colRef, { 
      ...data, 
      createdAt: Timestamp.now(), 
      updatedAt: Timestamp.now() 
    });
    return { id: docRef.id, ...data };
  } catch (err) {
    return handleFirestoreError(err, OperationType.CREATE, collectionPath);
  }
}

export async function updateDocumentById(collectionPath: string, docId: string, data: any) {
  try {
    const r = doc(db, collectionPath, docId);
    await updateDoc(r, { ...data, updatedAt: Timestamp.now() });
    return { id: docId, ...data };
  } catch (err) {
    return handleFirestoreError(err, OperationType.UPDATE, `${collectionPath}/${docId}`);
  }
}

export async function deleteDocumentById(collectionPath: string, docId: string) {
  try {
    const r = doc(db, collectionPath, docId);
    await deleteDoc(r);
    return docId;
  } catch (err) {
    return handleFirestoreError(err, OperationType.DELETE, `${collectionPath}/${docId}`);
  }
}

// Log of Recent document operations to back Dashboard's Recent Activity Log widget
export async function logAdminActivity(actionType: string, collectionName: string, detail: string) {
  try {
    const colRef = collection(db, 'adminLogs');
    await addDoc(colRef, {
      actionType,
      collectionName,
      detail,
      timestamp: Timestamp.now(),
      adminEmail: auth.currentUser?.email || 'System'
    });
  } catch (err) {
    console.error("Failed to write admin log:", err);
  }
}

export async function getRecentActivityLogs() {
  try {
    const colRef = collection(db, 'adminLogs');
    const q = query(colRef, orderBy('timestamp', 'desc'), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn("Failed retrieving admin logs:", err);
    return [];
  }
}

// Seeder function to auto-bootstrap the dynamic state of the website in firestore if empty
export async function seedInitialData() {
  try {
    // 1. check homeDrivingCard
    const hdCard = await getDocument('homeDrivingCard', 'main');
    if (!hdCard) {
      await setDoc(doc(db, 'homeDrivingCard', 'main'), {
        title: "Master the Road with Confidence.",
        description: "Patient instructors, defensive hazard drills, flexible pickup service, and guaranteed certification success for students of all ages.",
        stat1: "95% Pass Rate",
        stat2: "500+ Trained",
        buttonText: "Book First Lesson",
        buttonLink: "/driving",
        imageUrl: "",
        displayOrder: 1,
        active: true
      });
    }

    // 2. check homeRealEstateCard
    const hreCard = await getDocument('homeRealEstateCard', 'main');
    if (!hreCard) {
      await setDoc(doc(db, 'homeRealEstateCard', 'main'), {
        title: "Find Your Home with Trust.",
        description: "Expert guidance in buying, selling, custom home staging, and certified evaluations across regional suburbs with John Smith.",
        stat1: "200+ Sold",
        stat2: "15Y+ Exp.",
        buttonText: "Browse Listings",
        buttonLink: "/real-estate",
        imageUrl: "",
        displayOrder: 1,
        active: true
      });
    }

    // 3. check businessInfo
    const bInfo = await getDocument('businessInfo', 'main');
    if (!bInfo) {
      await setDoc(doc(db, 'businessInfo', 'main'), {
        drivingSchool: {
          phone: "555-0199",
          email: "lessons@jssafetydriving.com",
          hours: "Mon - Sat: 8:00 AM - 6:00 PM",
          address: "102 Yacht Club Rd Suite 4, Bayside Area"
        },
        realEstate: {
          phone: "555-0188",
          email: "listings@jsbrokerage.com",
          hours: "Mon - Fri: 9:00 AM - 5:00 PM (Sat Appt Only)",
          address: "102 Yacht Club Rd Suite 1, Bayside Area"
        },
        socialLinks: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
          youtube: "https://youtube.com",
          whatsapp: "https://whatsapp.com"
        },
        licenseInfo: "Licensed Broker #10928a3 & Certified Driving Academy Instructor Admin ID #45920b",
        copyrightText: "Copyright J&S Business Group. All Rights Reserved.",
        emergencyContact: "555-0111 (Driving fleet emergency response)",
        updatedAt: Timestamp.now()
      });
    }

    // 4. check whyChooseItems
    const whyItems = await getDocs(collection(db, 'whyChooseItems'));
    if (whyItems.empty) {
      const whyData = [
        { iconName: "Award", title: "Dual Licensure Elite", description: "John is a state-registered Broker & fully authorized Driver Instructor.", displayOrder: 1 },
        { iconName: "Users", title: "Custom Safety Training", description: "Specialized anxiety-handling drills and customizable road environments.", displayOrder: 2 },
        { iconName: "Home", title: "Unrivaled Neighborhood Intel", description: "Exclusive housing trends assessment across Oakridge Heights and Bayside areas.", displayOrder: 3 },
        { iconName: "MapPin", title: "Local Presence & Trust", description: "Active since 2008 with a deep community commitment and local reputation.", displayOrder: 4 }
      ];
      for (const item of whyData) {
        await addDoc(collection(db, 'whyChooseItems'), { ...item, createdAt: Timestamp.now(), updatedAt: Timestamp.now() });
      }
    }

    // 5. check updateCards
    const updates = await getDocs(collection(db, 'updateCards'));
    if (updates.empty) {
      const updateData = [
        { businessType: "driving", title: "Summer Teen Intake Open", description: "Get our special booking rate and schedule flexible slots for defensive road mastery programs during July-August.", badgeText: "Academy Promotion", ctaLink: "/driving", active: true },
        { businessType: "realestate", title: "CMA Valuation Special", description: "Thinking of selling in Oakridge? Schedule a comprehensiveComparative Market Analysis with John to map out your real-time equity value.", badgeText: "Broker Advisory", ctaLink: "/real-estate", active: true }
      ];
      for (const item of updateData) {
        await addDoc(collection(db, 'updateCards'), { ...item, createdAt: Timestamp.now(), updatedAt: Timestamp.now() });
      }
    }

    // 6. check drivingServices
    const dServices = await getDocs(collection(db, 'drivingServices'));
    if (dServices.empty) {
      for (let i = 0; i < defaultDrivingServices.length; i++) {
        const item = defaultDrivingServices[i];
        // Convert $ strings to numbers
        const numericPrice = parseFloat((item.price || "0").replace(/[^0-9.]/g, ""));
        await addDoc(collection(db, 'drivingServices'), {
          name: item.title,
          description: item.description,
          iconName: item.iconName,
          duration: item.duration || "",
          price: numericPrice,
          priceBadge: item.badge || "",
          displayOrder: i + 1,
          active: true,
          imageUrl: "",
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 7. check drivingPackages
    const dPackages = await getDocs(collection(db, 'drivingPackages'));
    if (dPackages.empty) {
      for (let i = 0; i < defaultDrivingPackages.length; i++) {
        const pkg = defaultDrivingPackages[i];
        const numericPrice = parseFloat((pkg.price || "0").replace(/[^0-9.]/g, ""));
        await addDoc(collection(db, 'drivingPackages'), {
          name: pkg.name,
          hoursIncluded: i === 0 ? 5 : i === 1 ? 10 : 20,
          features: pkg.features,
          price: numericPrice,
          isRecommended: i === 1,
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 8. check drivingInstructors
    const dInstructors = await getDocs(collection(db, 'drivingInstructors'));
    if (dInstructors.empty) {
      for (let i = 0; i < defaultInstructors.length; i++) {
        const ins = defaultInstructors[i];
        await addDoc(collection(db, 'drivingInstructors'), {
          name: ins.name,
          title: ins.speciality,
          experience: ins.experience,
          bio: `Dedicated professional instructor specializing in ${ins.speciality.toLowerCase()}. Deep focus on defensive principles and helping students pass tests on their first try.`,
          photoUrl: ins.imageUrl,
          availability: "Available",
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 9. check drivingFaqs
    const dFaqs = await getDocs(collection(db, 'drivingFaqs'));
    if (dFaqs.empty) {
      for (let i = 0; i < defaultDrivingFaqs.length; i++) {
        const faq = defaultDrivingFaqs[i];
        await addDoc(collection(db, 'drivingFaqs'), {
          question: faq.question,
          answer: faq.answer,
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 10. check properties
    const propsSnap = await getDocs(collection(db, 'properties'));
    if (propsSnap.empty) {
      for (let i = 0; i < defaultProperties.length; i++) {
        const p = defaultProperties[i];
        const numPrice = parseFloat((p.price || "0").replace(/[^0-9.]/g, ""));
        await addDoc(collection(db, 'properties'), {
          address: p.address,
          price: numPrice,
          bedrooms: p.beds,
          bathrooms: p.baths,
          sqft: p.sqft,
          propertyType: p.type === 'Apartment' ? 'Condo' : p.type as any,
          status: p.status === 'For Sale' ? 'For Sale' : 'Pending',
          mainImage: p.imageUrl,
          additionalImages: [],
          description: p.description,
          isFeatured: i < 3,
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 11. check realEstateServices
    const reServices = await getDocs(collection(db, 'realEstateServices'));
    if (reServices.empty) {
      for (let i = 0; i < defaultRealEstateServices.length; i++) {
        const item = defaultRealEstateServices[i];
        await addDoc(collection(db, 'realEstateServices'), {
          name: item.title,
          description: item.description,
          iconName: item.iconName,
          benefits: [
            "Experienced professional representation",
            "Meticulous contract evaluations",
            "Strategic local negotiation superiority"
          ],
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 12. check neighborhoods
    const nhSnap = await getDocs(collection(db, 'neighborhoods'));
    if (nhSnap.empty) {
      for (let i = 0; i < defaultNeighborhoods.length; i++) {
        const item = defaultNeighborhoods[i];
        await addDoc(collection(db, 'neighborhoods'), {
          name: item.name,
          priceRange: item.priceRange,
          vibe: item.vibe,
          schoolRating: item.schools,
          commuteTime: i === 0 ? "15-20 Mins" : i === 1 ? "25 Mins" : "10 Mins",
          amenities: ["Park Access", "Retail Centers", "Local Cafes"],
          imageUrl: item.imageUrl,
          featuredPropertyIds: [],
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 13. check realEstateFaqs
    const reFaqs = await getDocs(collection(db, 'realEstateFaqs'));
    if (reFaqs.empty) {
      const queries = [
        { question: "What is a Comparative Market Analysis (CMA)?", answer: "A CMA is an evaluation of similar recently-sold homes in the immediate neighborhood to establish a realistic pricing benchmark for listing or submitting offers." },
        { question: "How long does the average home listing take to sell?", answer: "Suburban homes sell anywhere between 5 and 35 days depending on season, pricing strategies, and staging quality. John works to minimize this time." },
        { question: "What fees do buyers have to pay of the commission?", answer: "In standard real estate transactions, commissions are typically built into the transaction from the seller's proceeds, meaning buyer agency representation usually comes at zero personal direct out-of-pocket broker cost." }
      ];
      for (let i = 0; i < queries.length; i++) {
        await addDoc(collection(db, 'realEstateFaqs'), {
          question: queries[i].question,
          answer: queries[i].answer,
          displayOrder: i + 1,
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    // 14. check testimonials
    const tSnap = await getDocs(collection(db, 'testimonials'));
    if (tSnap.empty) {
      for (let i = 0; i < defaultTestimonials.length; i++) {
        const item = defaultTestimonials[i];
        await addDoc(collection(db, 'testimonials'), {
          clientName: item.name,
          businessType: item.businessType === 'driving' ? 'Driving School' : 'Real Estate',
          rating: item.rating,
          content: item.text,
          photoUrl: "",
          featuredOnHome: i < 3,
          pagePlacement: item.businessType === 'driving' ? 'Driving Page' : 'Real Estate Page',
          dateReceived: Timestamp.now(),
          active: true,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
      }
    }

    console.log("Firestore database seeded successfully with mock/initial business patterns!");
  } catch (err) {
    console.warn("Bootstrap/seeding failed or was bypassed:", err);
  }
}
