/**
 * LabSphere Reusable Service Data Store
 * Single source of truth for all four laboratory service categories.
 */
window.LabSphereServiceData = {
  "chemical-analysis": {
    id: "chemical-analysis",
    number: "01",
    categoryLabel: "Analytical Chemistry",
    title: "Chemical Analysis",
    subtitle: "Investigating chemical composition, purity, and molecular characteristics through systematic analytical examination.",
    shortDescription: "Explore chemical composition, purity and relevant properties through systematic analytical examination.",
    heroImage: "assets/images/service-chemical.jpg",
    overviewImage: "assets/images/blog-chemical.jpg",
    overviewHeading: "Clarity on Composition, Purity & Chemical Behavior",
    overview: "Chemical analysis focuses on identifying what substances are present in a sample and understanding their relative proportions and chemical properties. At LabSphere, analytical investigations are structured around your specific research or industrial question—supporting formulation review, raw material evaluation, and investigative chemistry with clear, methodical observation.",
    importance: [
      {
        title: "Understanding Composition",
        description: "Clarify the chemical constituents present within a raw material, mixture, or formulated sample."
      },
      {
        title: "Evaluating Purity",
        description: "Examine purity profiles and detect unexpected chemical components that may influence performance."
      },
      {
        title: "Identifying Chemical Properties",
        description: "Observe key chemical characteristics that inform formulation decisions, stability, and compatibility."
      }
    ],
    applications: [
      {
        title: "Chemical Composition Evaluation",
        description: "Examining organic and inorganic samples to determine constituent profiles."
      },
      {
        title: "Purity Examination",
        description: "Assessing raw materials and intermediate compounds for chemical consistency."
      },
      {
        title: "Analytical Chemistry Research",
        description: "Supporting academic and industrial studies exploring reaction products and formulations."
      },
      {
        title: "Industrial Sample Investigation",
        description: "Investigating process samples, residues, or comparative material batches."
      }
    ],
    process: [
      {
        step: "01",
        title: "Sample Identification",
        description: "Review sample identity, chemical context, and the specific analytical question."
      },
      {
        step: "02",
        title: "Preparation",
        description: "Condition, dissolve, or prepare the specimen using suitable laboratory handling steps."
      },
      {
        step: "03",
        title: "Chemical Examination",
        description: "Conduct applicable analytical measurements to observe composition and chemical behavior."
      },
      {
        step: "04",
        title: "Analytical Reporting",
        description: "Organize observed analytical data into clear, structured documentation."
      }
    ],
    benefits: [
      {
        num: "01",
        title: "Informed Formulation Decisions",
        description: "Gain clearer visibility into chemical inputs before scaling or modifying processes."
      },
      {
        num: "02",
        title: "Methodical Investigation",
        description: "Structured analytical workflows tailored to the nature of the submitted chemical sample."
      },
      {
        num: "03",
        title: "Comparative Batch Insight",
        description: "Evaluate similarities and differences across multiple sample batches or references."
      },
      {
        num: "04",
        title: "Clear Scientific Documentation",
        description: "Receive organized observations presented in an accessible, unambiguous format."
      }
    ],
    sampleInformation: [
      "Sample name, chemical family, or material identifier",
      "Physical state (liquid, powder, solid, or solution)",
      "Number of samples to be evaluated",
      "Primary chemical question or testing objective",
      "Known safety, handling, or storage considerations",
      "Any supporting reference sheets or safety documentation (if available); our laboratory team can clarify exact requirements after reviewing your enquiry."
    ],
    faqs: [
      {
        q: "What types of samples are typically submitted for Chemical Analysis?",
        a: "Liquid solutions, powders, formulated mixtures, raw chemical inputs, and investigative process samples can be discussed during enquiry review."
      },
      {
        q: "Do I need to know the exact analytical method before submitting?",
        a: "No. Sharing your sample nature and what you want to understand allows our team to suggest an appropriate analytical approach."
      },
      {
        q: "Can I compare two different chemical batches?",
        a: "Yes, comparative evaluation between reference and test samples can be specified in your testing request."
      },
      {
        q: "How are sample handling requirements determined?",
        a: "Handling and container guidance depend on the specific chemical nature of your sample and will be clarified after reviewing your enquiry."
      }
    ],
    relatedIds: ["material-testing", "environmental-testing", "sample-analysis"]
  },

  "material-testing": {
    id: "material-testing",
    number: "02",
    categoryLabel: "Materials Science",
    title: "Material Testing",
    subtitle: "Evaluating material characteristics, structural behavior, and physical performance under controlled laboratory conditions.",
    shortDescription: "Understand material characteristics, physical properties and performance-related behaviour through laboratory evaluation.",
    heroImage: "assets/images/service-material.jpg",
    overviewImage: "assets/images/equip-material.jpg",
    overviewHeading: "Understanding Physical Behavior & Structural Integrity",
    overview: "Material testing examines how metals, polymers, composites, and engineered components behave when subjected to controlled physical or mechanical conditions. LabSphere supports researchers and engineering teams in characterizing material properties, comparing candidate materials, and investigating structural performance.",
    importance: [
      {
        title: "Understanding Material Behaviour",
        description: "Observe how materials respond to load, stress, or environmental exposure."
      },
      {
        title: "Evaluating Physical Properties",
        description: "Examine mechanical and structural traits relevant to your application."
      },
      {
        title: "Supporting Material Selection",
        description: "Generate structured observations that help compare candidate materials objectively."
      }
    ],
    applications: [
      {
        title: "Material Characterization",
        description: "Profiling baseline physical and structural traits of polymers, alloys, and composites."
      },
      {
        title: "Physical Property Evaluation",
        description: "Measuring mechanical response, surface traits, and durability indicators."
      },
      {
        title: "Structural Examination",
        description: "Inspecting internal or surface features using optical and microscopy systems."
      },
      {
        title: "Industrial Material Research",
        description: "Supporting product development teams evaluating new or modified material formulations."
      }
    ],
    process: [
      {
        step: "01",
        title: "Material Identification",
        description: "Document material class, geometry, and the performance properties of interest."
      },
      {
        step: "02",
        title: "Specimen Preparation",
        description: "Condition or mount specimens to suit the planned physical or structural evaluation."
      },
      {
        step: "03",
        title: "Property Evaluation",
        description: "Perform controlled mechanical, physical, or optical examinations."
      },
      {
        step: "04",
        title: "Result Documentation",
        description: "Compile measurements and visual observations into a clear evaluation summary."
      }
    ],
    benefits: [
      {
        num: "01",
        title: "Objective Material Comparison",
        description: "Compare multiple material candidates or processing routes side by side."
      },
      {
        num: "02",
        title: "Early Design Confidence",
        description: "Understand material behavior before committing to full-scale production."
      },
      {
        num: "03",
        title: "Microstructural Visibility",
        description: "Pair physical evaluation with microscopy insights when surface or structural detail matters."
      },
      {
        num: "04",
        title: "Consistent Specimen Handling",
        description: "Structured preparation and testing steps focused on repeatable observations."
      }
    ],
    sampleInformation: [
      "Material type (polymer, metal, composite, ceramic, etc.)",
      "Approximate specimen dimensions or form factor",
      "Number of test specimens available",
      "Specific physical or structural properties to evaluate",
      "Any pre-conditioning or orientation notes",
      "Technical drawings or background notes (if available); exact specimen requirements are confirmed after enquiry review."
    ],
    faqs: [
      {
        q: "What forms of material specimens can be evaluated?",
        a: "Coupons, films, molded parts, metallic sections, and composite pieces can be reviewed depending on the evaluation needed."
      },
      {
        q: "Can Material Testing be combined with microscopy?",
        a: "Yes, structural or surface examination using microscopy systems can complement physical property testing."
      },
      {
        q: "What if I am unsure about specimen dimensions?",
        a: "Share the current form and size of your material in the enquiry form, and our team will advise on preparation possibilities."
      },
      {
        q: "Is Material Testing suitable for early-stage R&D?",
        a: "Yes, it is well suited for comparing experimental formulations and understanding baseline material behavior."
      }
    ],
    relatedIds: ["chemical-analysis", "environmental-testing", "sample-analysis"]
  },

  "environmental-testing": {
    id: "environmental-testing",
    number: "03",
    categoryLabel: "Environmental Science",
    title: "Environmental Testing",
    subtitle: "Examining water, soil, and environmental specimens to support quality assessment and ecological research.",
    shortDescription: "Examine environmental samples such as water and soil to support scientific assessment and environmental quality investigations.",
    heroImage: "assets/images/service-environmental.jpg",
    overviewImage: "assets/images/blog-environmental.jpg",
    overviewHeading: "Structured Evaluation for Water, Soil & Environmental Samples",
    overview: "Environmental testing provides essential laboratory insight into natural and industrial surroundings. LabSphere conducts systematic examination of water, soil, and related environmental samples—helping researchers, organizations, and environmental teams assess sample characteristics and monitor relevant quality parameters.",
    importance: [
      {
        title: "Examining Environmental Samples",
        description: "Analyze water, soil, and sediment specimens using structured laboratory procedures."
      },
      {
        title: "Understanding Sample Characteristics",
        description: "Identify physical and chemical attributes present in environmental matrices."
      },
      {
        title: "Supporting Environmental Assessment",
        description: "Provide organized analytical observations for environmental studies and monitoring."
      }
    ],
    applications: [
      {
        title: "Water Sample Assessment",
        description: "Evaluating surface, process, or research water samples for key quality indicators."
      },
      {
        title: "Soil Sample Examination",
        description: "Investigating soil composition, moisture, and relevant chemical characteristics."
      },
      {
        title: "Environmental Research",
        description: "Supporting academic and field studies focused on environmental systems."
      },
      {
        title: "Quality Parameter Evaluation",
        description: "Tracking baseline environmental parameters across sampling locations or timepoints."
      }
    ],
    process: [
      {
        step: "01",
        title: "Sample Information Review",
        description: "Review sample origin, matrix type (water, soil, etc.), and study objectives."
      },
      {
        step: "02",
        title: "Sample Preparation",
        description: "Log, filter, or condition environmental specimens for analytical examination."
      },
      {
        step: "03",
        title: "Environmental Examination",
        description: "Conduct applicable chemical or physical measurements on the prepared samples."
      },
      {
        step: "04",
        title: "Findings Documentation",
        description: "Present observed environmental parameters clearly for your research or assessment."
      }
    ],
    benefits: [
      {
        num: "01",
        title: "Matrix-Appropriate Handling",
        description: "Careful attention to distinct requirements of water, soil, and solid environmental samples."
      },
      {
        num: "02",
        title: "Multi-Parameter Insight",
        description: "Evaluate related physical and chemical characteristics within a coordinated workflow."
      },
      {
        num: "03",
        title: "Research-Ready Observations",
        description: "Structured reporting suitable for environmental monitoring and academic analysis."
      },
      {
        num: "04",
        title: "Guided Sample Coordination",
        description: "Clear communication on sample details prior to laboratory intake."
      }
    ],
    sampleInformation: [
      "Sample matrix (e.g., water, soil, sediment)",
      "General sampling source or project context",
      "Total number of environmental samples",
      "Parameters or characteristics of interest",
      "Current storage or transport conditions",
      "Field notes or project background (if available); specific intake instructions are clarified upon review."
    ],
    faqs: [
      {
        q: "What environmental sample types does LabSphere examine?",
        a: "We primarily support water, soil, and related environmental specimens aligned with your research or assessment needs."
      },
      {
        q: "Can multiple sampling locations be submitted together?",
        a: "Yes, you can specify the total number of samples and site identifiers in the testing request."
      },
      {
        q: "How should environmental samples be stored before enquiry?",
        a: "Note your current storage conditions in the form; our team will provide appropriate coordination guidance after reviewing your request."
      },
      {
        q: "Is this service suitable for academic environmental studies?",
        a: "Yes, we welcome enquiries from academic researchers and environmental study groups."
      }
    ],
    relatedIds: ["chemical-analysis", "material-testing", "sample-analysis"]
  },

  "sample-analysis": {
    id: "sample-analysis",
    number: "04",
    categoryLabel: "Analytical Services",
    title: "Sample Analysis",
    subtitle: "Examining submitted specimens through structured preparation, systematic observation, and analytical evaluation.",
    shortDescription: "Examine submitted samples through appropriate preparation, systematic observation and analytical evaluation.",
    heroImage: "assets/images/service-sample.jpg",
    overviewImage: "assets/images/equip-prep.jpg",
    overviewHeading: "Structured Preparation & Systematic Specimen Evaluation",
    overview: "Sample analysis encompasses the organized intake, preparation, and multi-angle examination of submitted laboratory specimens. Whether a sample requires optical inspection, preliminary characterization, or coordinated analytical evaluation, LabSphere applies careful preparation and systematic observation to help you understand what your sample reveals.",
    importance: [
      {
        title: "Understanding Sample Identity",
        description: "Establish clear baseline observations for unknown, comparative, or research specimens."
      },
      {
        title: "Organized Sample Examination",
        description: "Apply structured preparation and handling to protect specimen integrity."
      },
      {
        title: "Supporting Analytical Investigation",
        description: "Generate dependable observations that guide follow-on testing or research steps."
      }
    ],
    applications: [
      {
        title: "Sample Preparation",
        description: "Controlled aliquoting, conditioning, and mounting prior to analytical measurement."
      },
      {
        title: "Sample Characterization",
        description: "Observing physical, optical, or chemical traits of submitted specimens."
      },
      {
        title: "Analytical Examination",
        description: "Investigating sample properties using appropriate laboratory instrumentation."
      },
      {
        title: "Research Sample Evaluation",
        description: "Supporting exploratory studies with structured specimen observation."
      }
    ],
    process: [
      {
        step: "01",
        title: "Sample Registration",
        description: "Log specimen identifiers, quantity, and the stated investigation objective."
      },
      {
        step: "02",
        title: "Sample Preparation",
        description: "Prepare specimens carefully in controlled cleanroom or benchtop facilities."
      },
      {
        step: "03",
        title: "Analytical Examination",
        description: "Carry out optical, physical, or chemical observations appropriate to the sample."
      },
      {
        step: "04",
        title: "Observation Reporting",
        description: "Deliver a clear, structured record of all laboratory observations."
      }
    ],
    benefits: [
      {
        num: "01",
        title: "Dedicated Specimen Traceability",
        description: "Each sample is tracked systematically from registration through reporting."
      },
      {
        num: "02",
        title: "Controlled Preparation Environment",
        description: "Clean preparation workflows minimize cross-contamination or handling artifacts."
      },
      {
        num: "03",
        title: "Flexible Investigative Scope",
        description: "Adaptable to exploratory specimens where initial characterization guides next steps."
      },
      {
        num: "04",
        title: "Transparent Communication",
        description: "Clear documentation of preparation steps and observed sample characteristics."
      }
    ],
    sampleInformation: [
      "Unique sample name or batch code",
      "Brief description of sample origin and physical form",
      "Number of specimens to be registered",
      "Key questions or observations you are seeking",
      "Any special handling, light, or temperature sensitivity",
      "Supporting background documents (if applicable); intake details are finalized upon review."
    ],
    faqs: [
      {
        q: "How is Sample Analysis different from Chemical or Material Testing?",
        a: "Sample Analysis focuses on structured preparation, registration, and multi-faceted specimen examination, especially for exploratory or mixed-requirement samples."
      },
      {
        q: "Can I submit a small batch of exploratory samples?",
        a: "Yes, specify the number of samples and your objective in the testing request form."
      },
      {
        q: "Does LabSphere handle sample preparation?",
        a: "Yes, controlled sample preparation is an integral part of our Sample Analysis workflow."
      },
      {
        q: "What happens after I submit a Sample Analysis enquiry?",
        a: "Our laboratory team reviews your sample details and coordinates with you on the appropriate evaluation steps."
      }
    ],
    relatedIds: ["chemical-analysis", "material-testing", "environmental-testing"]
  }
};
