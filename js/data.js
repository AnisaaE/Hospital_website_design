// js/data.js

const doctorsData = [
    {
        id: 1,
        name: "Dr. Thomas Henry",
        department: "Cardiology",
        price: "$150",
        image: "images/team/1.jpg",
        shortDesc: "Expert in cardiovascular diseases with 15 years of experience.",
        fullDesc: "Dr. Thomas Henry graduated with honors from the University of Wyoming. He specializes in invasive cardiology, performing coronary angiograms, stent placements, and treating hypertension. He is dedicated to heart health and preventive care.",
        education: [
             { year: "2005-2007", degree: "MBBS, M.D", school: "University of Wyoming" },
             { year: "2008-2010", degree: "Specialist", school: "Netherland Medical College" }
        ],
        skills: ["Heart Surgery", "Hypertension", "Cardiac Care"]
    },
    {
        id: 2,
        name: "Dr. Harrison Samuel",
        department: "Radiology",
        price: "$120",
        image: "images/team/2.jpg",
        shortDesc: "Leading expert in MRI and CT imaging technologies.",
        fullDesc: "Dr. Samuel is a leading radiologist specializing in diagnostic imaging. He works with the latest MRI and CT scan technologies to provide accurate diagnoses for complex internal conditions.",
        education: [
             { year: "2010-2015", degree: "Radiology Expert", school: "University of Japan" }
        ],
        skills: ["MRI", "CT Scan", "X-Ray Analysis"]
    },
    {
        id: 3,
        name: "Dr. Alexander James",
        department: "Dental",
        price: "$100",
        image: "images/team/dentist.jpg",
        shortDesc: "Specialist in cosmetic dentistry and oral surgery.",
        fullDesc: "Dr. James provides comprehensive dental care, focusing on cosmetic dentistry, implants, and oral surgery. He ensures a pain-free experience and a perfect smile for all his patients.",
        education: [
             { year: "2011-2014", degree: "DDS", school: "University of California" }
        ],
        skills: ["Implants", "Cosmetic Dentistry", "Oral Surgery"]
    },
    {
        id: 4,
        name: "Dr. Elena John",
        department: "Pediatry",
        price: "$90",
        image: "https://seaview.choc.org/wp-content/uploads/sites/7/2021/09/retina@2x-1140x600.jpg",
        shortDesc: "Compassionate care for children from newborns to adolescents.",
        fullDesc: "Dr. John loves working with children. He specializes in pediatric development, vaccinations, and treating common childhood illnesses with a gentle and friendly approach.",
        education: [
             { year: "2012-2016", degree: "Pediatric Medicine", school: "London Medical School" }
        ],
        skills: ["Child Care", "Vaccination", "Developmental Checkups"]
    },
    {
        id: 5,
        name: "Dr. Henry Samuel",
        department: "Neurology",
        price: "$200",
        image: "images/team/4.jpg",
        shortDesc: "Expert in treating disorders of the nervous system.",
        fullDesc: "Dr. Samuel treats conditions such as epilepsy, stroke, and headaches. He uses advanced neurological testing to determine the best treatment plans for his patients.",
        education: [
             { year: "2008-2012", degree: "Neurology", school: "Harvard Medical School" }
        ],
        skills: ["Brain Surgery", "Epilepsy Treatment", "Stroke Recovery"]
    },
    {
        id: 6,
        name: "Dr. Thomas Alexander",
        department: "Traumatology",
        price: "$180",
        image: "images/team/travma.jpeg",
        shortDesc: "Specialist in emergency care and bone fractures.",
        fullDesc: "Dr. Alexander is an expert in treating acute injuries, fractures, and trauma. He works in the emergency unit ensuring rapid recovery for patients with physical injuries.",
        education: [
             { year: "2009-2013", degree: "Trauma Surgery", school: "Berlin Medical Institute" }
        ],
        skills: ["Emergency Surgery", "Fracture Repair", "Rehabilitation"]
    }
];

const servicesData = [
    {
        id: 1,
        name: "Standard Check-up",
        category: "Check-up",
        price: "$150",
        image: "https://simshospitals.com/wp-content/uploads/2022/12/health-check-ups.png",
        description: "Includes Full Blood Count, ECG, Internal Medicine consultation, and Chest X-Ray.",
        details: "Our Standard Check-up package is designed to provide a comprehensive overview of your current health status. It is recommended for adults under 40 to be performed once a year. This screening helps in the early detection of common health issues such as anemia, infection, hypertension, and lung diseases.",
        features: [
            "Complete Blood Count (Hemogram)",
            "Fasting Blood Sugar",
            "Kidney Function Test (Creatinine)",
            "Liver Function Test (ALT/AST)",
            "ECG (Heart Rhythm)",
            "Chest X-Ray",
            "Internal Medicine Doctor Consultation"
        ]
    },
    {
        id: 2,
        name: "Women's Wellness",
        category: "Check-up",
        price: "$220",
        image: "images/service/service-2.jpg",
        description: "Specialized for women over 30. Includes Gynecology exam and Mammography.",
        details: "This package focuses on women's specific health needs. It includes screening for breast cancer, cervical cancer, and hormonal imbalances. Essential for women over 30 to maintain reproductive and general health.",
        features: [
            "Gynecology Examination",
            "Smear Test (Cervical Screening)",
            "Mammography (Breast Screening)",
            "Thyroid Function Test (TSH)",
            "Vitamin D & B12 Levels",
            "Bone Density Scan"
        ]
    },
    {
        id: 3,
        name: "Child Health Package",
        category: "Check-up",
        price: "$100",
        image: "https://intrepidhealthgroup.com/wp-content/uploads/2024/08/Childrens-Healthcare-1.jpg",
        description: "Full screening for children. Includes Eye exam, ENT check, and Pediatrician consultation.",
        details: "Ensure your child is growing healthy and strong. This package checks for vision problems, hearing issues, and general growth development markers.",
        features: [
            "Pediatrician Examination",
            "Eye Sight Test",
            "Hearing Test (ENT)",
            "Growth & Development Analysis",
            "Basic Blood Panel",
            "Urine Analysis"
        ]
    },
    {
        id: 5,
        name: "Full Blood Panel",
        category: "Laboratory",
        price: "$50",
        image: "images/service/service-6.jpg",
        description: "Complete blood count (CBC), lipid profile, liver function tests.",
        details: "The most fundamental blood test that gives a detailed snapshot of your biochemistry. Requires 12 hours of fasting.",
        features: [
            "White Blood Cells",
            "Red Blood Cells",
            "Hemoglobin",
            "Cholesterol (LDL/HDL)",
            "Triglycerides"
        ]
    },
    {
        id: 8,
        name: "MRI Scan (Full Body)",
        category: "Diagnostics",
        price: "$400",
        image: "https://practiceplusgroup.com/wp-content/uploads/2025/07/news-mri-scanner.webp",
        description: "High-resolution Magnetic Resonance Imaging.",
        details: "Our state-of-the-art 3 Tesla MRI machine provides crystal clear images of soft tissues. Non-invasive and radiation-free.",
        features: [
            "Brain MRI",
            "Spine MRI",
            "Joint Imaging",
            "Contrast Dye (if needed)",
            "Radiologist Report included"
        ]
    }
];

const announcementsData = [
    {
        id: 1,
        title: "Free Heart Screening Camp",
        date: "2025-11-20", 
        category: "Campaign",
        image: "https://lubasmedical.com/wp-content/uploads/2018/06/ezgif.com-gif-maker-21-1.jpg",
        content: "Join us for a free heart health check-up this weekend. Our cardiologists will be performing free ECG and blood pressure checks for citizens over 50.",
        details: "We are organizing a massive health camp aiming to prevent cardiovascular diseases. The event will take place in the main hall. Please bring your ID. We expect over 500 participants.",
        files: [
            { type: "PDF", name: "Event_Brochure.pdf" },
            { type: "Word", name: "Registration_Form.docx" }
        ]
    },
    {
        id: 2,
        title: "New MRI Machine Arrived",
        date: "2025-11-15",
        category: "News",
        image: "https://phelpshealth.org/sites/default/files/2019-11/01_MR_2909_NGWB_Rillias_30T_5A_13%20def_V2_C.jpg",
        content: "We have upgraded our radiology department with the latest 3 Tesla MRI machine for better diagnostics.",
        details: "The new machine provides 40% clearer images and reduces scan time by half. This is a huge step forward for our Neurology and Orthopedics departments.",
        files: [] 
    },
    {
        id: 3,
        title: "50% Discount on Dental Care",
        date: "2025-11-10",
        category: "Campaign",
        image: "images/blog/blog-1.jpg",
        content: "Get half price on teeth whitening and cleaning services until the end of the month.",
        details: "Valid for all patients. Appointment is required. This campaign is part of our 'Healthy Smile' initiative.",
        files: [
            { type: "Image", name: "Coupon_Code.png" }
        ]
    },
    {
        id: 4,
        title: "COVID-19 Vaccination Update",
        date: "2025-11-05",
        category: "Announcement",
        image: "https://emhealth.org/wp-content/uploads/sites/2/2022/11/Depositphotos_351906518_xl-2015-scaled.jpg",
        content: "New booster shots are available for risk groups. Visit us between 9 AM and 5 PM.",
        details: "Please bring your vaccination card. No appointment needed for citizens over 65.",
        files: [
            { type: "PDF", name: "Ministry_Guidelines.pdf" }
        ]
    },
    {
        id: 5,
        title: "Blood Donation Drive",
        date: "2025-10-28",
        category: "Event",
        image: "https://ssbhealthcare.com/wp-content/uploads/2023/06/close-up-patient-with-tubes-her-arm-squeezing-ball-her-hand-while-donating-blood_1200x800.jpg",
        content: "Give blood, save a life. Our mobile blood bank will be at the city center.",
        details: "Every donor gets a free health check and a snack pack. Your blood can save up to 3 lives.",
        files: []
    },
    {
        id: 6,
        title: "Old Seminar Archive",
        date: "2025-09-15",
        category: "News",
        image: "images/blog/blog-4.jpg",
        content: "Archive footage from last year's medical seminar.",
        details: "Just an older post to test the sorting functionality.",
        files: []
    }
];