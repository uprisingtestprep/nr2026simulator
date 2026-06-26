const QUESTIONS = [
  {
    "id": 1,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "A 45-year-old patient presents with acute onset aphasia. DWI shows bright signal in the left MCA territory but FLAIR is negative in the same region. What is the most likely interpretation?",
    "options": {
      "A": "Acute ischemic stroke with symptom onset within approximately 4.5 hours",
      "B": "Subacute infarct with chronic gliosis causing persistent DWI abnormality",
      "C": "T2 shine-through artifact causing false-positive DWI signal in that region",
      "D": "Postictal changes following left hemispheric seizure activity in recent hours"
    },
    "answer": "A",
    "explanation": "DWI-FLAIR mismatch (DWI bright, FLAIR negative) indicates symptom onset within approximately 4.5 hours, as FLAIR takes several hours to become positive in acute infarction. This mismatch can guide thrombolysis eligibility in patients with unknown onset time. T2 shine-through would show ADC map without restricted diffusion."
  },
  {
    "id": 2,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "Which MRI sequence is most sensitive for detecting acute subarachnoid hemorrhage within the first 6 hours of symptom onset?",
    "options": {
      "A": "Non-contrast CT of the head remains the most sensitive initial imaging modality",
      "B": "FLAIR MRI sequence demonstrates sulcal hyperintensity in acute subarachnoid hemorrhage",
      "C": "Gradient echo T2-star sequence shows hypointense blooming in subarachnoid spaces",
      "D": "Diffusion-weighted imaging detects early cytotoxic edema in subarachnoid hemorrhage"
    },
    "answer": "A",
    "explanation": "Non-contrast CT is the gold standard and most sensitive modality for acute SAH within the first 6 hours, with sensitivity approaching 98%. FLAIR MRI can also show sulcal hyperintensity in SAH, but CT surpasses it in sensitivity during the hyperacute phase. SWI/GRE sequences detect hemosiderin but are not primary tools for acute SAH diagnosis."
  },
  {
    "id": 3,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "A patient undergoes CT perfusion for suspected acute stroke. The mean transit time (MTT) is prolonged and CBF is reduced, but CBV is normal. This pattern most likely represents which territory?",
    "options": {
      "A": "Irreversible infarct core with cell death and loss of autoregulation occurring",
      "B": "Ischemic penumbra with viable but at-risk tissue requiring urgent reperfusion",
      "C": "Luxury perfusion in a subacute infarct with hyperemia and blood-brain barrier breakdown",
      "D": "Normal perfusion variant due to technical artifact in CT perfusion post-processing"
    },
    "answer": "B",
    "explanation": "The pattern of prolonged MTT, reduced CBF, but preserved CBV indicates autoregulation is intact and the tissue is in the ischemic penumbra. This viable but at-risk brain tissue is the therapeutic target for thrombolysis and mechanical thrombectomy. The infarct core shows reduced CBV due to irreversible cellular damage and failed autoregulation."
  },
  {
    "id": 4,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "On MR spectroscopy of a suspected brain tumor, which metabolite ratio elevation most specifically suggests high-grade malignancy?",
    "options": {
      "A": "Elevated NAA-to-creatine ratio indicating preserved neuronal metabolic activity",
      "B": "Elevated choline-to-NAA ratio reflecting increased membrane turnover and cell proliferation",
      "C": "Elevated myo-inositol reflecting reactive gliosis and astrocyte proliferation in tissue",
      "D": "Elevated lipid and lactate peaks indicating necrotic tumor core and anaerobic metabolism"
    },
    "answer": "B",
    "explanation": "Elevated choline-to-NAA (Cho/NAA) ratio reflects increased membrane phospholipid turnover associated with high cell proliferation in high-grade tumors. NAA is a neuronal marker that decreases as neurons are replaced by tumor. Lipid/lactate peaks can also indicate necrosis in GBM, but the Cho/NAA ratio is the most specific marker for malignancy."
  },
  {
    "id": 5,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "Which DSA finding during cerebral angiography is most consistent with a fusiform aneurysm rather than a saccular aneurysm?",
    "options": {
      "A": "Focal outpouching with a distinct neck arising from an arterial bifurcation point",
      "B": "Diffuse circumferential dilation involving a long arterial segment without a definable neck",
      "C": "Lobulated contour with multiple daughter sacs suggesting recent growth or instability",
      "D": "Blister-like protrusion on the vessel wall measuring less than three millimeters diameter"
    },
    "answer": "B",
    "explanation": "Fusiform aneurysms demonstrate diffuse circumferential dilation of a vessel segment without a discrete neck, in contrast to saccular aneurysms which have a defined neck at an arterial bifurcation. Fusiform aneurysms most commonly involve the basilar artery and vertebral arteries. They carry different rupture risk profiles and treatment considerations compared to saccular aneurysms."
  },
  {
    "id": 6,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "A radiologist reviews a brain MRI with susceptibility-weighted imaging (SWI). Multiple hypointense foci are noted in the white matter and basal ganglia. What is the most specific explanation?",
    "options": {
      "A": "Calcification deposits showing blooming artifact on SWI due to magnetic susceptibility",
      "B": "Microhemorrhages containing hemosiderin demonstrating blooming effect on SWI sequence",
      "C": "Small vessels with deoxygenated blood creating susceptibility effects on SWI sequence",
      "D": "Air-containing structures adjacent to brain parenchyma causing susceptibility artifact on SWI"
    },
    "answer": "B",
    "explanation": "SWI is exquisitely sensitive to blood products, particularly hemosiderin from old microhemorrhages, which cause hypointense blooming artifacts due to their paramagnetic properties. Multiple microhemorrhages in white matter and basal ganglia are characteristic of cerebral amyloid angiopathy (lobar distribution) or hypertensive small vessel disease (deep distribution). Calcifications are also hypointense on SWI but are distinguished by CT correlation."
  },
  {
    "id": 7,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "During CTA of the head, a vessel segment appears as a filling defect within a hyperdense proximal MCA. What does this most likely represent?",
    "options": {
      "A": "Dense MCA sign on NCCT indicating acute thrombus within the middle cerebral artery",
      "B": "Susceptibility vessel sign on MRI indicating acute MCA occlusion from thrombus",
      "C": "Acute thrombus causing filling defect on CTA confirming large vessel occlusion",
      "D": "Atherosclerotic plaque causing focal stenosis but preserving distal contrast filling"
    },
    "answer": "C",
    "explanation": "A filling defect within a vessel on CTA, particularly in the setting of a dense MCA sign on NCCT, confirms large vessel occlusion (LVO) by acute thrombus. Identifying LVO on CTA is critical for triaging patients to mechanical thrombectomy. The dense MCA sign reflects spontaneous hyperdensity of clot on non-contrast CT, whereas CTA provides definitive luminal assessment."
  },
  {
    "id": 8,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "Which MRI sequence is most appropriate for evaluating the patency of the dural venous sinuses in suspected cerebral venous thrombosis?",
    "options": {
      "A": "Pre-contrast T1-weighted spin echo sequence evaluating inherent signal within sinuses",
      "B": "MR venography using 2D time-of-flight or contrast-enhanced techniques for sinus flow",
      "C": "Diffusion-weighted imaging evaluating restricted diffusion in thrombosed venous sinuses",
      "D": "T2 FLAIR imaging demonstrating signal abnormality within the occluded dural sinus lumen"
    },
    "answer": "B",
    "explanation": "MR venography, either by 2D time-of-flight (TOF) or contrast-enhanced MRV, is the sequence of choice for evaluating dural venous sinus patency. TOF sequences detect flow, and absence of flow signal in a sinus suggests thrombosis. Pre-contrast T1 can show subacute thrombus as hyperintense, but MRV provides the most direct assessment of sinus patency."
  },
  {
    "id": 9,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "A neuroradiologist reviews perfusion MRI using dynamic susceptibility contrast (DSC). Which parameter is most directly derived from the area under the concentration-time curve?",
    "options": {
      "A": "Mean transit time representing the average time for contrast traversal through the tissue",
      "B": "Cerebral blood volume representing the total blood volume within the imaging voxel",
      "C": "Cerebral blood flow calculated by deconvolution of the tissue and arterial input function",
      "D": "Time to peak representing the delay until maximum contrast concentration in the tissue"
    },
    "answer": "B",
    "explanation": "In DSC perfusion MRI, cerebral blood volume (CBV) is most directly derived from the area under the concentration-time curve, representing the total amount of blood per unit volume of brain tissue. CBF is derived through deconvolution with an arterial input function, while MTT is calculated as CBV/CBF by the central volume principle. CBV is the most direct measurement in DSC perfusion."
  },
  {
    "id": 10,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 1,
    "question": "A 30-year-old pregnant woman needs evaluation of a suspected brain mass. Which imaging approach is most appropriate as the initial study?",
    "options": {
      "A": "Non-contrast MRI brain without gadolinium as the safest initial imaging modality",
      "B": "CT of the head with and without contrast using low-dose technique for fetal protection",
      "C": "MRI brain with gadolinium contrast because fetal risk is minimal after first trimester",
      "D": "Skull radiograph followed by CT perfusion to minimize radiation dose to the fetus"
    },
    "answer": "A",
    "explanation": "Non-contrast MRI is the preferred initial imaging modality in pregnant patients as it avoids ionizing radiation and gadolinium contrast agents, which can cross the placenta and have uncertain fetal effects. MRI is safe in all trimesters for soft tissue brain evaluation. Gadolinium is generally avoided unless absolutely necessary due to uncertain fetal risk, particularly in the first trimester."
  },
  {
    "id": 11,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "Which structure marks the boundary between the anterior and middle cranial fossae on axial brain imaging?",
    "options": {
      "A": "Lesser wing of the sphenoid bone forming the anterior cranial fossa posterior limit",
      "B": "Greater wing of the sphenoid bone and petrous ridge separating the middle fossa",
      "C": "Clinoid processes forming the boundary between anterior and cavernous sinus compartments",
      "D": "Cribriform plate of the ethmoid bone located at the anterior skull base midline"
    },
    "answer": "A",
    "explanation": "The lesser wing of the sphenoid bone forms the posterior boundary of the anterior cranial fossa, separating it from the middle cranial fossa. The greater wing of the sphenoid and petrous ridge of the temporal bone form the posterior boundary of the middle cranial fossa. These anatomical landmarks are critical for localizing skull base lesions."
  },
  {
    "id": 12,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "On a normal MRI brain, the hippocampus is best evaluated in which imaging plane?",
    "options": {
      "A": "Axial plane parallel to the AC-PC line providing optimal hippocampal body visualization",
      "B": "Coronal plane perpendicular to the long axis of the hippocampus for volumetric assessment",
      "C": "Sagittal plane showing hippocampal head and tail along the entire medial temporal lobe",
      "D": "Oblique axial plane tilted 45 degrees to demonstrate hippocampal subfield architecture"
    },
    "answer": "B",
    "explanation": "The coronal plane oriented perpendicular to the long axis of the hippocampus is optimal for evaluating hippocampal morphology, atrophy, and internal architecture including the CA1-CA4 subfields. This orientation is standard in epilepsy MRI protocols and for assessing mesial temporal sclerosis. Volumetric MRI hippocampal assessments typically use coronal T1 MPRAGE sequences."
  },
  {
    "id": 13,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "Which normal variant in the Circle of Willis is most commonly associated with posterior circulation aneurysm formation?",
    "options": {
      "A": "Fetal posterior cerebral artery arising from the internal carotid artery bilaterally",
      "B": "Azygos anterior cerebral artery representing fusion of both A2 ACA segments midline",
      "C": "Persistent trigeminal artery connecting the cavernous ICA to the basilar artery trunk",
      "D": "Hypoplastic A1 segment of the anterior cerebral artery on one side unilaterally"
    },
    "answer": "A",
    "explanation": "Fetal posterior cerebral artery (fetal PCA), where the PCA arises from the ICA rather than the basilar artery, is associated with increased aneurysm formation at the PCA origin, particularly at the ICA-PCA junction. The hemodynamic stress from flow redirection predisposes to aneurysm development. Persistent trigeminal artery is a rare carotid-basilar anastomosis but is less commonly associated with posterior circulation aneurysms."
  },
  {
    "id": 14,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "A 55-year-old patient's MRI shows a T2 hypointense structure at the posterior commissure that causes upward gaze palsy. Which structure is most likely involved?",
    "options": {
      "A": "Pineal gland region compressing the dorsal midbrain and superior colliculus at this level",
      "B": "Posterior commissure with compression of vertical gaze center in the pretectal area",
      "C": "Periaqueductal gray matter surrounding the cerebral aqueduct in the dorsal midbrain",
      "D": "Superior vermis of the cerebellum compressing the dorsal midbrain from below posteriorly"
    },
    "answer": "A",
    "explanation": "A mass in the pineal gland region compresses the dorsal midbrain (tectum) including the superior colliculi and Edinger-Westphal nucleus, causing Parinaud syndrome (upward gaze palsy, convergence retraction nystagmus, light-near dissociation). This is the classic presentation of pineal region masses. Compression of the vertical gaze center in the pretectum is the mechanism."
  },
  {
    "id": 15,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "On a normal brain MRI, the internal capsule posterior limb is best identified by which landmark on axial imaging at the level of the basal ganglia?",
    "options": {
      "A": "White matter structure located between the putamen laterally and the thalamus medially",
      "B": "White matter tract situated between the caudate nucleus head and putamen anteriorly",
      "C": "Compact white matter bundle traversing the genu of the corpus callosum anteriorly",
      "D": "Deep white matter between the thalamus medially and the globus pallidus laterally"
    },
    "answer": "A",
    "explanation": "The posterior limb of the internal capsule lies between the putamen laterally and the thalamus medially on axial imaging at the basal ganglia level. It contains the corticospinal tract and is critically important in stroke assessment, as posterior limb involvement correlates with motor deficits. The anterior limb lies between the caudate head and putamen."
  },
  {
    "id": 16,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "Which anatomical structure separates the anterior horn of the lateral ventricle from the caudate nucleus head?",
    "options": {
      "A": "Septum pellucidum forming the medial wall of both lateral ventricle anterior horns",
      "B": "No structure separates them as the caudate nucleus forms the lateral wall of the anterior horn",
      "C": "Internal capsule anterior limb separating the caudate from the lateral ventricle anteriorly",
      "D": "Corpus callosum genu forming the superior and anterior boundary of the anterior horn"
    },
    "answer": "B",
    "explanation": "The caudate nucleus head forms the lateral wall of the anterior horn of the lateral ventricle; there is no separate structure between them. This anatomic relationship is why subependymal spread of tumors or germinal matrix hemorrhages commonly involve the caudate region. The septum pellucidum forms the medial wall, and the corpus callosum genu forms the superior wall."
  },
  {
    "id": 17,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "A normal variant seen in approximately 20% of the population, characterized by a cerebellar tonsil positioned 3-5 mm below the foramen magnum, is best described as which entity?",
    "options": {
      "A": "Chiari I malformation with symptomatic tonsillar herniation requiring surgical decompression",
      "B": "Normal variant low-lying cerebellar tonsils without clinical significance in asymptomatic individuals",
      "C": "Chiari II malformation associated with lumbar myelomeningocele and callosal dysgenesis",
      "D": "Acquired tonsillar herniation from increased intracranial pressure requiring urgent evaluation"
    },
    "answer": "B",
    "explanation": "Cerebellar tonsils positioned 3-5 mm below the foramen magnum are generally considered a normal variant in asymptomatic individuals. Chiari I malformation is typically diagnosed when tonsils herniate more than 5 mm below the foramen magnum, particularly when associated with symptoms such as headache, myelopathy, or syrinx. Clinical correlation is essential, as the degree of herniation alone does not determine clinical significance."
  },
  {
    "id": 18,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "On a sagittal brain MRI, which structure is used as a reference plane for the standard orientation of axial brain images?",
    "options": {
      "A": "Bicommissural line connecting the anterior commissure to the posterior commissure (AC-PC line)",
      "B": "Reid baseline connecting the inferior orbital rim to the external auditory meatus",
      "C": "Canthomeatal line connecting the outer canthus of the eye to the external auditory meatus",
      "D": "Orbitomeatal line used for skull base CT angulation to reduce ocular lens radiation exposure"
    },
    "answer": "A",
    "explanation": "The AC-PC (anterior commissure to posterior commissure) line is the standard reference plane for MRI brain imaging, particularly in neuroanatomical and functional MRI studies. It provides consistent anatomic orientation across patients. The canthomeatal and orbitomeatal lines are used for CT positioning, while the Reid baseline is an anthropological reference. The AC-PC line allows standardized brain atlas comparison."
  },
  {
    "id": 19,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 2,
    "question": "Which ventricular structure is most susceptible to hydrocephalus from a tectal glioma due to its anatomic location?",
    "options": {
      "A": "Fourth ventricle obstructed at the foramina of Luschka and Magendie by posterior fossa mass",
      "B": "Cerebral aqueduct of Sylvius compressed by the tectal glioma causing obstructive hydrocephalus",
      "C": "Third ventricle obstructed at the foramen of Monro by anterior midbrain mass compression",
      "D": "Lateral ventricles symmetrically dilated from choroid plexus hypersecretion in this setting"
    },
    "answer": "B",
    "explanation": "Tectal gliomas arise from the tectum (dorsal midbrain) and characteristically compress the cerebral aqueduct of Sylvius, causing obstructive hydrocephalus with dilation of the third and lateral ventricles. This is the classic imaging presentation of tectal plate glioma. Endoscopic third ventriculostomy (ETV) is often performed for CSF diversion without tumor resection, given the benign natural history of tectal gliomas."
  },
  {
    "id": 20,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "When using a systematic approach to characterize a brain lesion on MRI, which feature is most critical for distinguishing an intra-axial from an extra-axial mass?",
    "options": {
      "A": "Signal intensity on T1-weighted imaging relative to gray matter and cerebrospinal fluid",
      "B": "Presence of a CSF cleft or displaced cortex between the lesion and brain parenchyma",
      "C": "Pattern of contrast enhancement including ring, homogeneous, or peripheral enhancement",
      "D": "Lesion location relative to midline structures and ventricular system displacement pattern"
    },
    "answer": "B",
    "explanation": "The most critical distinguishing feature for extra-axial versus intra-axial location is the presence of a CSF cleft (pial cleft sign) or visualization of displaced cortex between the mass and brain parenchyma, indicating the lesion is outside the brain. Extra-axial masses characteristically expand the subarachnoid space, buckle the gray matter inward, and may show a dural tail. Enhancement pattern and signal characteristics inform diagnosis but not location."
  },
  {
    "id": 21,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "A structured radiology report for brain tumor evaluation should include all of the following EXCEPT which element?",
    "options": {
      "A": "Lesion size in three orthogonal dimensions using standardized measurement technique",
      "B": "Recommendation for the specific surgical approach including craniotomy entry point location",
      "C": "Relationship of tumor to eloquent cortex and major white matter tracts for surgical planning",
      "D": "Enhancement characteristics and presence or absence of surrounding T2 signal abnormality"
    },
    "answer": "B",
    "explanation": "A structured radiology report should describe imaging findings, measurements, location relative to eloquent cortex, and enhancement characteristics to guide surgical planning, but should not dictate the specific surgical approach (e.g., craniotomy entry point). The surgical technique is the neurosurgeon's domain based on clinical and imaging information. Radiologists provide information to inform surgical decisions, not prescribe them."
  },
  {
    "id": 22,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "When characterizing a ring-enhancing brain lesion, which imaging feature most specifically favors primary CNS lymphoma over high-grade glioma?",
    "options": {
      "A": "Marked perilesional edema disproportionate to the size of the enhancing lesion",
      "B": "Restricted diffusion within the solid enhancing component on diffusion-weighted imaging",
      "C": "Multiple lesions crossing the corpus callosum in a butterfly distribution pattern",
      "D": "Cystic or necrotic center with thick irregular ring enhancement on post-contrast T1"
    },
    "answer": "B",
    "explanation": "Primary CNS lymphoma (PCNSL) characteristically demonstrates restricted diffusion within the solid enhancing component, reflecting its high cellularity and small cell size. GBM more typically shows ring enhancement with a necrotic center. The butterfly pattern across the corpus callosum can occur in both entities. Restricted diffusion in a solid lesion is a key distinguishing feature favoring lymphoma over GBM."
  },
  {
    "id": 23,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "The RADS (Reporting and Data System) approach applied to brain lesions emphasizes which primary goal in standardized reporting?",
    "options": {
      "A": "Providing a differential diagnosis list ranked by likelihood for all identified brain lesions",
      "B": "Categorizing lesions into actionable management categories to guide clinical decision-making",
      "C": "Standardizing imaging protocol selection based on clinical indication and patient demographics",
      "D": "Documenting all incidental findings regardless of clinical relevance in a structured format"
    },
    "answer": "B",
    "explanation": "The RADS systems (such as BIRADS, LI-RADS) categorize findings into actionable management tiers rather than simply listing differentials. This approach standardizes radiologist recommendations and reduces variability in clinical decision-making. The goal is to translate imaging findings into clear management guidance (e.g., no action, short-term follow-up, tissue sampling). This improves communication between radiologists and clinicians."
  },
  {
    "id": 24,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "On systematic MRI lesion analysis, which combination of features is most consistent with a benign cystic lesion versus a cystic tumor?",
    "options": {
      "A": "Wall enhancement with irregular internal septations and solid mural nodule component",
      "B": "Non-enhancing thin wall, signal following CSF on all sequences, and no surrounding edema",
      "C": "Restricted diffusion in the dependent portion with ring enhancement and surrounding gliosis",
      "D": "T1 hyperintense fluid content with peripheral enhancement and mild perilesional T2 signal"
    },
    "answer": "B",
    "explanation": "A benign cyst (e.g., arachnoid cyst or Virchow-Robin space) follows CSF signal on all sequences (T1 dark, T2 bright, FLAIR suppressed), has a non-enhancing thin wall, and lacks surrounding edema. Cystic tumors typically have irregular or enhancing walls, solid components, or internal complexity. FLAIR suppression is particularly reassuring as tumors maintain FLAIR hyperintensity due to protein content or cellularity."
  },
  {
    "id": 25,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "A neuroradiologist evaluates lesion multiplicity on a brain MRI. Having more than one lesion most significantly impacts the differential diagnosis by making which diagnosis much less likely?",
    "options": {
      "A": "Brain metastases which classically present as multiple lesions throughout the brain parenchyma",
      "B": "Primary high-grade glioma which is nearly always a solitary lesion at initial presentation",
      "C": "Primary CNS lymphoma which frequently presents as multiple periventricular lesions simultaneously",
      "D": "Multiple sclerosis plaques which characteristically affect multiple white matter locations simultaneously"
    },
    "answer": "B",
    "explanation": "Primary high-grade gliomas (GBM) are nearly always solitary lesions at initial diagnosis, which is a critical distinguishing feature from metastases. Multiple enhancing lesions strongly favor metastases over primary brain tumor. PCNSL can be multifocal in immunocompromised patients. When multiple ring-enhancing lesions are identified, a systemic primary malignancy with brain metastases should be the leading diagnostic consideration."
  },
  {
    "id": 26,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "Which MRI feature best distinguishes true leptomeningeal enhancement from normal vascular structures in the subarachnoid space?",
    "options": {
      "A": "Enhancement that persists on delayed post-contrast images beyond 10 minutes after injection",
      "B": "Linear or nodular enhancement following the sulcal and cisternal surface of the brain",
      "C": "Enhancement that diminishes on FLAIR post-contrast images compared to standard T1 post-contrast",
      "D": "Punctate enhancement in a gyral pattern that follows the distribution of cerebral arteries"
    },
    "answer": "B",
    "explanation": "True leptomeningeal enhancement appears as linear or nodular enhancement that follows the sulcal contours and cisternal surfaces of the brain, distinguished from normal vascular enhancement by its continuous coating pattern along the meningeal surface. Post-contrast FLAIR is highly sensitive for leptomeningeal disease as it suppresses CSF signal, making thin enhancement more conspicuous. Vascular enhancement is typically punctate and follows arterial anatomy."
  },
  {
    "id": 27,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 3,
    "question": "When reporting a brain lesion for biopsy planning, which MRI sequence provides the most useful information for identifying the most metabolically active area to target?",
    "options": {
      "A": "T2-weighted FLAIR sequence showing maximum extent of tumor infiltration including edema",
      "B": "MR perfusion showing areas of increased relative cerebral blood volume within the lesion",
      "C": "Standard post-contrast T1-weighted sequence showing the enhancing component of the lesion",
      "D": "Diffusion tensor imaging demonstrating white matter tract involvement adjacent to the tumor"
    },
    "answer": "B",
    "explanation": "MR perfusion showing areas of highest relative cerebral blood volume (rCBV) within a tumor identifies the most metabolically active, highest-grade region for stereotactic biopsy targeting, reducing sampling error. Enhancing areas on post-contrast T1 can also guide biopsy, but perfusion imaging identifies high-grade foci even in non-enhancing tumor. Targeting high-rCBV regions maximizes diagnostic yield for grading."
  },
  {
    "id": 28,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "A 62-year-old patient presents with a heterogeneously enhancing right temporal mass with central necrosis and surrounding edema. IDH mutation testing returns wild-type. What is the WHO 2021 diagnosis?",
    "options": {
      "A": "Glioblastoma, IDH-wildtype, WHO grade 4 with TERT promoter mutation and EGFR amplification",
      "B": "Diffuse astrocytoma, IDH-mutant, WHO grade 2 with favorable prognosis and younger patient age",
      "C": "Oligodendroglioma, IDH-mutant and 1p/19q co-deleted, WHO grade 2 demonstrating characteristic features",
      "D": "Anaplastic astrocytoma, IDH-wildtype, WHO grade 3 requiring further molecular characterization testing"
    },
    "answer": "A",
    "explanation": "Under the 2021 WHO classification, a diffuse glioma that is IDH-wildtype with typical imaging features of GBM (necrosis, ring enhancement, extensive edema) is classified as Glioblastoma, IDH-wildtype, WHO grade 4, even without classic histologic features. Additional molecular markers (TERT promoter mutation, EGFR amplification, +7/-10 chromosome pattern) confirm GBM classification. IDH-wildtype astrocytomas with these molecular signatures are grade 4 regardless of histology."
  },
  {
    "id": 29,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "Which imaging feature on MR perfusion best differentiates high-grade glioma from solitary brain metastasis?",
    "options": {
      "A": "High rCBV in peritumoral T2 signal abnormality adjacent to the main enhancing lesion",
      "B": "Low rCBV throughout the entire lesion including the enhancing rim and necrotic center",
      "C": "Symmetric bilateral white matter T2 signal abnormality surrounding both lesion types equally",
      "D": "Absence of contrast enhancement on post-gadolinium T1 sequence excluding high-grade glioma"
    },
    "answer": "A",
    "explanation": "High rCBV in the peritumoral T2 signal abnormality (beyond the enhancing margin) strongly favors high-grade glioma, as this represents infiltrating tumor within the edematous zone. In brain metastases, the peritumoral T2 signal represents vasogenic edema without tumor infiltration, and rCBV in this zone is typically low. This distinction is critical for surgical planning and biopsy targeting."
  },
  {
    "id": 30,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "A 35-year-old presents with seizures and a cortical/subcortical frontal mass that is T2 hyperintense without enhancement and has blurred gray-white junction. IDH mutation is positive with 1p/19q co-deletion. What is the WHO 2021 classification?",
    "options": {
      "A": "Oligodendroglioma, IDH-mutant and 1p/19q co-deleted, grade 2 or 3 based on histology",
      "B": "Diffuse astrocytoma, IDH-mutant, grade 2 because 1p/19q co-deletion excludes astrocytoma lineage",
      "C": "Glioblastoma, IDH-mutant, grade 4 requiring complete molecular profiling for accurate classification",
      "D": "Ganglioglioma, IDH-mutant, grade 1 with excellent prognosis after complete surgical resection"
    },
    "answer": "A",
    "explanation": "Under WHO 2021 classification, IDH mutation combined with 1p/19q co-deletion defines oligodendroglioma regardless of morphology. The imaging features (cortical/subcortical location, T2 bright, non-enhancing in low grade, calcification) are classic for oligodendroglioma. Grade 2 vs. 3 distinction is based on histological features (mitotic activity, microvascular proliferation). IDH mutation with 1p/19q co-deletion is pathognomonic for oligodendroglioma lineage."
  },
  {
    "id": 31,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "The 'butterfly glioma' imaging pattern refers to a glioblastoma that characteristically infiltrates which structure to involve both cerebral hemispheres?",
    "options": {
      "A": "Anterior commissure connecting the olfactory tracts and anterior temporal lobes bilaterally",
      "B": "Corpus callosum allowing tumor spread from one hemisphere to the contralateral hemisphere",
      "C": "Internal capsule bilaterally allowing tumor to spread through deep white matter tracts",
      "D": "Interhemispheric fissure with tumor growing along the falx to involve both sides directly"
    },
    "answer": "B",
    "explanation": "The butterfly glioma pattern refers to GBM that crosses the midline through the corpus callosum, creating a bilateral mass with a butterfly or horseshoe appearance on axial MRI. The corpus callosum is the major commissural pathway connecting the hemispheres and is a preferred route for GBM spread. This pattern portends poor prognosis due to bilateral involvement and is considered unresectable by most neurosurgical standards."
  },
  {
    "id": 32,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "Which imaging finding on post-treatment MRI is most consistent with pseudoprogression rather than true tumor progression after chemoradiation for GBM?",
    "options": {
      "A": "New enhancement appearing more than 6 months after completion of chemoradiation therapy",
      "B": "Increased enhancement within 12 weeks of completing radiotherapy with clinical stability",
      "C": "Decreased rCBV on perfusion MRI within the new enhancing lesion at follow-up imaging",
      "D": "New contralateral hemisphere enhancing lesion appearing 3 months after completing treatment"
    },
    "answer": "B",
    "explanation": "Pseudoprogression is most commonly seen within 12 weeks of completing concurrent chemoradiation (Stupp protocol), manifesting as increased enhancement that mimics tumor progression but actually represents treatment-related inflammation and necrosis. Clinical stability or improvement supports pseudoprogression. Low rCBV on perfusion imaging and amino acid PET can help differentiate pseudoprogression (low metabolism) from true progression (high metabolism/rCBV)."
  },
  {
    "id": 33,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "A pilocytic astrocytoma in a child most characteristically appears on MRI as which imaging pattern?",
    "options": {
      "A": "Solid infiltrating T2 hyperintense mass without enhancement in the deep white matter",
      "B": "Cystic posterior fossa mass with an avidly enhancing mural nodule and non-enhancing cyst wall",
      "C": "Ring-enhancing lesion with central necrosis and extensive surrounding T2 signal abnormality",
      "D": "Heterogeneous mass with calcification, hemorrhage, and irregular nodular contrast enhancement"
    },
    "answer": "B",
    "explanation": "Pilocytic astrocytoma (WHO grade 1) classically presents as a cystic cerebellar mass with a brightly enhancing mural nodule and a non-enhancing cyst wall in children. This is the most common pediatric posterior fossa tumor. The cyst wall does not enhance because it is reactive rather than neoplastic. Surgical resection of the mural nodule is curative in most cases with excellent prognosis."
  },
  {
    "id": 34,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "MGMT promoter methylation status in GBM is important because it predicts response to which specific treatment?",
    "options": {
      "A": "Anti-VEGF therapy with bevacizumab targeting tumor angiogenesis and blood-brain barrier breakdown",
      "B": "Temozolomide alkylating chemotherapy causing DNA cross-linking in tumor cells causing apoptosis",
      "C": "EGFR tyrosine kinase inhibitors targeting amplified EGFR receptor in GBM tumor cells",
      "D": "Immune checkpoint inhibitors targeting PD-L1 expression on tumor-infiltrating lymphocytes"
    },
    "answer": "B",
    "explanation": "MGMT (O6-methylguanine-DNA methyltransferase) promoter methylation silences the MGMT repair gene, preventing tumor cells from repairing DNA damage caused by temozolomide alkylating chemotherapy. Methylated MGMT is associated with improved response to temozolomide and significantly better overall survival in GBM. MGMT methylation is one of the most important prognostic and predictive biomarkers in neuro-oncology."
  },
  {
    "id": 35,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "A 28-year-old with NF1 presents with bilateral optic pathway thickening and T2 signal abnormality. The lesions are non-enhancing. What is the most appropriate management strategy?",
    "options": {
      "A": "Immediate surgical resection to prevent further visual loss from optic pathway involvement",
      "B": "Serial imaging surveillance with visual field testing as most NF1 optic gliomas are indolent",
      "C": "Urgent radiation therapy to prevent bilateral blindness from progressive optic nerve involvement",
      "D": "Stereotactic biopsy to confirm IDH mutation status and WHO grade before any treatment decision"
    },
    "answer": "B",
    "explanation": "Optic pathway gliomas in NF1 (typically pilocytic astrocytoma, WHO grade 1) are generally indolent and often do not require treatment. The standard approach is watchful waiting with serial MRI and ophthalmologic evaluation. Treatment (typically chemotherapy, not radiation, to avoid radiation-induced damage) is reserved for progressive visual loss or radiographic progression. Radiation is avoided in young children due to neurodevelopmental effects."
  },
  {
    "id": 36,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "A WHO grade 4 diffuse intrinsic pontine glioma (DIPG) on MRI shows expansile T2 signal throughout the pons that engulfs the basilar artery. Which histone mutation is most characteristic of this tumor?",
    "options": {
      "A": "IDH1 R132H mutation found in adult-type diffuse gliomas including secondary GBM variants",
      "B": "H3 K27M mutation in H3F3A or HIST1H3B gene defining diffuse midline glioma WHO grade 4",
      "C": "BRAF V600E mutation characteristic of pediatric low-grade gliomas with favorable prognosis",
      "D": "EGFR amplification with vIII deletion characteristic of adult GBM but not pediatric tumors"
    },
    "answer": "B",
    "explanation": "Diffuse intrinsic pontine glioma (DIPG) is now classified under the 2021 WHO entity 'Diffuse Midline Glioma, H3 K27-altered, WHO grade 4.' The H3 K27M mutation (in H3F3A or HIST1H3B) is the defining molecular alteration, replacing the descriptive DIPG terminology. This mutation is also found in thalamic and spinal midline gliomas. The prognosis is extremely poor, with median survival under 15 months."
  },
  {
    "id": 37,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 4,
    "question": "Which imaging characteristic best differentiates a dysembryoplastic neuroepithelial tumor (DNET) from a low-grade glioma in a young patient with seizures?",
    "options": {
      "A": "Cortical location with a multinodular 'bubbly' or 'soap bubble' appearance and no perilesional edema",
      "B": "Deep white matter location with T2 hyperintensity and mild mass effect on adjacent structures",
      "C": "Avidly enhancing solid cortical mass with associated cortical dysplasia on high-resolution MRI",
      "D": "Homogeneous T2 signal with clearly defined margins and significant contrast enhancement pattern"
    },
    "answer": "A",
    "explanation": "DNET classically presents as a cortical-based lesion with a characteristic multinodular 'bubbly' or 'soap bubble' appearance on T2 MRI, no perilesional edema, no enhancement, and no mass effect. It is associated with focal cortical dysplasia and long-standing drug-resistant focal epilepsy in young patients. The cortical location and bubbly morphology distinguish it from infiltrating low-grade gliomas."
  },
  {
    "id": 38,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "A patient with known lung adenocarcinoma presents with a ring-enhancing lesion at the gray-white junction. Which imaging feature most distinguishes brain metastasis from GBM in this context?",
    "options": {
      "A": "Location at the gray-white junction at the watershed zone between cortex and deep white matter",
      "B": "Relatively thin, regular ring enhancement compared to the thick irregular ring of GBM",
      "C": "Absence of satellite lesions and limited perilesional edema relative to the enhancing component",
      "D": "High rCBV in the peritumoral T2 signal zone beyond the enhancing rim of the main lesion"
    },
    "answer": "A",
    "explanation": "Brain metastases characteristically locate at the gray-white junction (watershed zone) where hematogenous spread occurs due to the abrupt change in vessel caliber. GBM typically arises from white matter. The gray-white junction location combined with a known primary malignancy strongly favors metastasis. High peritumoral rCBV distinguishes GBM from metastasis, where peritumoral T2 represents vasogenic edema without tumor infiltration."
  },
  {
    "id": 39,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "Primary CNS lymphoma in an immunocompetent patient most characteristically enhances in which pattern and is located in which brain region?",
    "options": {
      "A": "Ring enhancement in the temporal lobes bilaterally with associated meningeal involvement pattern",
      "B": "Homogeneous solid enhancement in periventricular white matter or corpus callosum region",
      "C": "Nodular leptomeningeal enhancement spreading along cranial nerve sheaths and sulcal surfaces",
      "D": "Heterogeneous enhancement with central necrosis in the basal ganglia and thalamic structures"
    },
    "answer": "B",
    "explanation": "PCNSL in immunocompetent patients typically presents as homogeneously enhancing solid masses in periventricular locations, particularly involving the corpus callosum, basal ganglia, and thalami. The avid homogeneous enhancement reflects the densely cellular, highly vascular nature of lymphoma. In contrast, immunocompromised patients (e.g., AIDS-related PCNSL) more often show ring enhancement and necrosis, mimicking toxoplasmosis."
  },
  {
    "id": 40,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "A patient with AIDS and CD4 count of 45 cells/µL has multiple ring-enhancing lesions. The initial workup should include which diagnostic test to differentiate toxoplasmosis from CNS lymphoma?",
    "options": {
      "A": "Stereotactic brain biopsy targeting the largest lesion for histopathological diagnosis immediately",
      "B": "Serum Toxoplasma gondii IgG antibody titer and empirical anti-toxoplasma therapy response",
      "C": "MR spectroscopy demonstrating choline elevation to confirm lymphoma versus toxoplasmosis",
      "D": "FDG-PET scan showing hypermetabolism in lesion indicating lymphoma rather than toxoplasmosis"
    },
    "answer": "B",
    "explanation": "In AIDS patients with multiple ring-enhancing lesions, the standard approach is to obtain serum Toxoplasma IgG (positive in most cases of reactivation toxoplasmosis) and initiate empirical anti-toxoplasma therapy. Clinical and imaging improvement within 2 weeks confirms toxoplasmosis; lack of response mandates biopsy for CNS lymphoma. Thallium SPECT or FDG-PET can support lymphoma when toxoplasma serology is negative."
  },
  {
    "id": 41,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "Leptomeningeal carcinomatosis on MRI is best detected using which specific sequence and contrast administration technique?",
    "options": {
      "A": "Pre-contrast T1 FLAIR showing isointense signal in subarachnoid spaces around the brain",
      "B": "Post-contrast FLAIR showing enhancement of sulcal CSF spaces after gadolinium administration",
      "C": "DWI showing restricted diffusion in the subarachnoid space from tumor seeding of meninges",
      "D": "T2-weighted FLAIR showing hyperintense signal in the subarachnoid spaces around the brain"
    },
    "answer": "B",
    "explanation": "Post-contrast FLAIR (also called FLAIR-IR or post-gadolinium FLAIR) is the most sensitive technique for detecting leptomeningeal carcinomatosis, as CSF signal is suppressed, allowing thin leptomeningeal enhancement to become conspicuous against the dark background. Standard post-contrast T1 can miss subtle leptomeningeal disease. Post-contrast FLAIR has largely replaced standard post-contrast T1 as the optimal sequence for leptomeningeal disease detection."
  },
  {
    "id": 42,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "A patient treated with whole-brain radiation therapy for brain metastases develops new white matter T2 hyperintensities 8 months later with no new enhancing lesions. What is the most likely diagnosis?",
    "options": {
      "A": "Radiation-induced leukoencephalopathy from white matter demyelination due to radiotherapy",
      "B": "Progressive multifocal leukoencephalopathy from JC virus reactivation after cranial irradiation",
      "C": "New diffusely infiltrating leptomeningeal metastases mimicking white matter signal change",
      "D": "Osmotic demyelination syndrome from rapid correction of hyponatremia in this patient"
    },
    "answer": "A",
    "explanation": "Radiation-induced leukoencephalopathy is a well-recognized delayed complication of whole-brain radiation therapy, typically occurring months to years after treatment. It manifests as diffuse white matter T2/FLAIR hyperintensity without enhancement, reflecting myelin injury and small vessel damage. Cognitive decline and gait disturbance are common clinical manifestations. This is distinguished from tumor progression by the absence of enhancement and diffuse rather than focal distribution."
  },
  {
    "id": 43,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "The 'sunflower' or 'butterfly' enhancement pattern in primary CNS lymphoma refers to which specific imaging finding?",
    "options": {
      "A": "Bilateral symmetric periventricular enhancement extending through the corpus callosum to both sides",
      "B": "Concentric ring pattern of enhancement alternating with non-enhancing zones within a large mass",
      "C": "Linear enhancement along perivascular spaces creating a sunflower appearance in white matter",
      "D": "Nodular dural-based enhancement radiating from a central core along dural folds and reflections"
    },
    "answer": "A",
    "explanation": "The butterfly or sunflower pattern in PCNSL refers to bilateral periventricular enhancement extending through the corpus callosum to involve both hemispheres symmetrically, creating a butterfly shape on axial imaging. This pattern reflects the propensity of lymphoma cells to spread along perivascular spaces and across commissural fibers. This same butterfly pattern can be seen in GBM spreading across the corpus callosum, making clinical context essential."
  },
  {
    "id": 44,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "A patient with known breast cancer has multiple small enhancing lesions in the posterior fossa, cerebellar hemispheres, and cerebral cortex. The pattern of enhancement on MRI is best described as which type?",
    "options": {
      "A": "Leptomeningeal carcinomatosis with diffuse sulcal and cisternal enhancement from CSF seeding",
      "B": "Multiple parenchymal brain metastases distributed throughout the cerebellum and cerebral cortex",
      "C": "Pachymeningeal (dural) metastases with thickening and nodular enhancement of the dura mater",
      "D": "Intramedullary spinal cord metastases with concurrent intracranial parenchymal lesion involvement"
    },
    "answer": "B",
    "explanation": "Multiple small discrete enhancing lesions in the cerebellum, cortex, and other parenchymal locations in a patient with known breast cancer are most consistent with multiple parenchymal brain metastases. Breast cancer is the most common cause of brain metastases in women. The parenchymal location distinguishes these from leptomeningeal disease (sulcal enhancement) or pachymeningeal disease (dural enhancement), though all patterns can coexist."
  },
  {
    "id": 45,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "Which primary tumor type is most notorious for causing hemorrhagic brain metastases, appearing as T1 hyperintense lesions on MRI?",
    "options": {
      "A": "Small cell lung carcinoma with extensive bone marrow and brain involvement at presentation",
      "B": "Melanoma, renal cell carcinoma, choriocarcinoma, and thyroid carcinoma as hemorrhagic metastases",
      "C": "Prostate adenocarcinoma with osteoblastic skeletal metastases and occasional brain involvement",
      "D": "Colorectal adenocarcinoma with liver metastases that occasionally spread to the brain parenchyma"
    },
    "answer": "B",
    "explanation": "Melanoma, renal cell carcinoma, choriocarcinoma, and thyroid carcinoma are the classic causes of hemorrhagic brain metastases (mnemonic: MR CT). These tumors are highly vascular and prone to bleeding within metastatic deposits. T1 hyperintensity reflects subacute blood products (methemoglobin) within the lesion. Melanoma is particularly notable as melanin itself can be T1 hyperintense independent of hemorrhage."
  },
  {
    "id": 46,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 5,
    "question": "A patient develops new periventricular T2 signal abnormalities 18 months after intrathecal methotrexate therapy for ALL. Imaging shows no enhancement. What is the most likely diagnosis?",
    "options": {
      "A": "Methotrexate-induced leukoencephalopathy causing delayed white matter toxicity after intrathecal therapy",
      "B": "Recurrence of ALL with leptomeningeal infiltration causing periventricular signal abnormality",
      "C": "Progressive multifocal leukoencephalopathy from JC virus reactivation in immunocompromised patient",
      "D": "Posterior reversible encephalopathy syndrome from hypertension during chemotherapy administration"
    },
    "answer": "A",
    "explanation": "Methotrexate-induced leukoencephalopathy is a well-known delayed neurotoxicity of intrathecal and high-dose systemic methotrexate therapy, presenting as white matter T2/FLAIR hyperintensity typically in a periventricular distribution without enhancement. It results from disruption of folate metabolism in oligodendrocytes leading to myelin injury. Clinical findings include cognitive decline, seizures, and leukoencephalopathy on imaging without features of active infection or recurrent disease."
  },
  {
    "id": 47,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "A 60-year-old woman presents with a dural-based extra-axial mass showing avid homogeneous enhancement and a dural tail sign. The tumor appears isointense to gray matter on T2. What is the most likely diagnosis?",
    "options": {
      "A": "Dural metastasis appearing extra-axial with dural tail and enhancement on post-contrast imaging",
      "B": "Meningioma, the most common extra-axial brain tumor arising from arachnoid cap cells",
      "C": "Hemangiopericytoma, an aggressive dural tumor with lobulated contour and heterogeneous enhancement",
      "D": "Solitary fibrous tumor of the dura with hypointense T2 signal from dense collagen content"
    },
    "answer": "B",
    "explanation": "Meningioma is the most common benign extra-axial brain tumor, arising from arachnoid cap cells of the meninges. Classic imaging features include dural-based location, homogeneous avid enhancement, dural tail sign, T2 isointensity to gray matter, and a CSF cleft separating it from the brain. The dural tail represents reactive dural enhancement and does not necessarily indicate tumor spread."
  },
  {
    "id": 48,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "A 45-year-old man with NF2 presents with a mass at the right cerebellopontine angle that is T2 hyperintense with intense enhancement. He reports progressive right-sided hearing loss. What is the most likely diagnosis?",
    "options": {
      "A": "Epidermoid cyst with restricted diffusion filling the right cerebellopontine angle cistern",
      "B": "Vestibular schwannoma arising from the vestibular branch of CN VIII at the internal auditory canal",
      "C": "Meningioma of the right CPA arising from the posterior petrous face and tentorium edge",
      "D": "Facial nerve schwannoma arising from CN VII within the internal auditory canal and fallopian canal"
    },
    "answer": "B",
    "explanation": "Vestibular schwannoma (acoustic neuroma) is the most common CPA-cisternal mass, arising from the Schwann cell sheath of the vestibular nerve, most commonly at the glial-Schwann cell junction within the internal auditory canal. Classic features include ice-cream cone shape extending into the IAC, T2 hyperintensity, avid enhancement, and progressive sensorineural hearing loss. NF2 patients develop bilateral vestibular schwannomas."
  },
  {
    "id": 49,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "On MRI of the sella, a pituitary adenoma measuring 8 mm that does not deform the sellar floor is classified as which type?",
    "options": {
      "A": "Pituitary macroadenoma measuring greater than 10 mm with suprasellar extension component",
      "B": "Pituitary microadenoma measuring less than 10 mm confined within the sella turcica boundaries",
      "C": "Rathke cleft cyst with T1 hyperintense content within the pituitary gland at this location",
      "D": "Pituitary hyperplasia from secondary hypothyroidism causing diffuse gland enlargement uniformly"
    },
    "answer": "B",
    "explanation": "Pituitary adenomas are classified as microadenomas (less than 10 mm) or macroadenomas (10 mm or greater). An 8 mm lesion within the sella without sellar floor erosion or suprasellar extension is a microadenoma. On dynamic gadolinium-enhanced MRI, microadenomas appear as hypointense foci compared to the normally enhancing pituitary gland during the early enhancement phase due to their disrupted portal blood supply."
  },
  {
    "id": 50,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "A suprasellar mass in a 10-year-old presents with bitemporal hemianopia and diabetes insipidus. MRI shows a cystic and solid lesion with T1 hyperintense content and calcification on CT. What is the most likely diagnosis?",
    "options": {
      "A": "Pituitary adenoma with cystic degeneration showing suprasellar extension and chiasm compression",
      "B": "Craniopharyngioma with adamantinomatous type showing cholesterol-rich cyst and calcification",
      "C": "Rathke cleft cyst with proteinaceous content causing signal abnormality in the sella region",
      "D": "Hypothalamic hamartoma causing gelastic seizures without visual symptoms in this age group"
    },
    "answer": "B",
    "explanation": "Adamantinomatous craniopharyngioma is the classic pediatric suprasellar tumor presenting with bitemporal hemianopia (chiasm compression) and diabetes insipidus (hypothalamic/stalk involvement). CT shows calcification in up to 90% of cases, and MRI demonstrates heterogeneous cystic-solid components with T1 hyperintense cholesterol-rich cyst content ('motor oil' cyst). This is the most common pediatric suprasellar tumor."
  },
  {
    "id": 51,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "Which feature on MRI most reliably distinguishes a meningioma from a dural metastasis when both appear as dural-based enhancing masses?",
    "options": {
      "A": "Presence of T2 hypointensity and homogeneous enhancement favoring meningioma over metastasis",
      "B": "Known history of systemic malignancy strongly favoring dural metastasis as the primary diagnosis",
      "C": "Absence of hyperostosis of adjacent bone on CT, which is typical of meningioma but not metastasis",
      "D": "Multiplicity of dural lesions strongly favoring metastasis over solitary meningioma presentation"
    },
    "answer": "D",
    "explanation": "Multiple dural-based enhancing lesions strongly favor dural metastases over meningioma, as meningiomas can be multiple but dural metastases from breast, prostate, and lung are a more common cause of multiple dural masses. CT demonstrating hyperostosis of adjacent bone is characteristic of meningioma. However, when there is diagnostic uncertainty and known primary malignancy, tissue sampling may be required."
  },
  {
    "id": 52,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "A 30-year-old presents with a well-circumscribed CPA mass that is hypointense on DWI with no restriction, T2 hyperintense, and does not enhance. It insinuates around vessels and cranial nerves. What is the diagnosis?",
    "options": {
      "A": "Arachnoid cyst within the CPA cistern with complete CSF signal characteristics on all sequences",
      "B": "Epidermoid cyst with characteristic restricted diffusion on DWI and engulfing neurovascular structures",
      "C": "Dermoid cyst with T1 hyperintense fat content and posterior fossa location in young patient",
      "D": "Vestibular schwannoma with internal cystic degeneration causing T2 hyperintensity and no enhancement"
    },
    "answer": "B",
    "explanation": "Epidermoid cysts are the third most common CPA mass and characteristically demonstrate restricted diffusion on DWI (bright on DWI, dark on ADC), which distinguishes them from arachnoid cysts that follow CSF signal. They insinuate around and engulf neurovascular structures rather than displacing them. On conventional sequences they mimic CSF (T2 bright, FLAIR suppressed), but DWI is the key differentiating sequence."
  },
  {
    "id": 53,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "A pituitary macroadenoma compresses the optic chiasm. Which visual field defect is expected and what is the anatomic explanation?",
    "options": {
      "A": "Homonymous hemianopia from retrochiasmal optic tract compression in the posterior suprasellar region",
      "B": "Bitemporal hemianopia from compression of crossing nasal fibers at the optic chiasm midpoint",
      "C": "Monocular visual loss from unilateral optic nerve compression within the optic canal area",
      "D": "Central scotoma from macular fiber compression at the chiasm by the inferiorly located tumor"
    },
    "answer": "B",
    "explanation": "Pituitary macroadenomas compress the optic chiasm from below, most severely affecting the crossing fibers from the nasal retina that carry temporal visual field information. This produces the classic bitemporal hemianopia. The degree of visual deficit correlates with the degree of chiasmal compression on MRI. Superior extension of the macroadenoma to contact or compress the chiasm is a critical finding to report for surgical planning."
  },
  {
    "id": 54,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "Which WHO grade most commonly applies to a meningioma demonstrating brain invasion on surgical pathology, even without other atypical histological features?",
    "options": {
      "A": "WHO grade 1 (benign) with brain invasion representing an artifact of specimen processing technique",
      "B": "WHO grade 2 (atypical) since brain invasion alone confers grade 2 classification regardless of histology",
      "C": "WHO grade 3 (anaplastic) because brain invasion indicates malignant behavior requiring adjuvant treatment",
      "D": "WHO grade 1 unless additional mitotic figures or necrosis are present to warrant higher grade"
    },
    "answer": "B",
    "explanation": "Per the 2021 WHO CNS tumor classification, brain invasion by a meningioma is sufficient to classify it as WHO grade 2 (atypical meningioma), regardless of other histological features. This change from previous criteria recognizes the aggressive behavior associated with brain invasion, including higher recurrence rates. Imaging findings such as irregular margins and brain edema may suggest brain invasion but histopathologic confirmation is required."
  },
  {
    "id": 55,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "A 55-year-old with Cushing disease has a pituitary gland that appears enlarged but homogeneous without a discrete nodule on high-resolution dynamic MRI. What is the most likely explanation?",
    "options": {
      "A": "Ectopic ACTH-secreting tumor located outside the sella producing Cushing disease in this patient",
      "B": "Pituitary microadenoma below MRI resolution with 40% of ACTH adenomas occult on standard MRI",
      "C": "Normal pituitary gland with Cushing disease from adrenal adenoma producing excess cortisol directly",
      "D": "Pituitary hyperplasia from chronic CRH stimulation causing diffuse gland enlargement without discrete adenoma"
    },
    "answer": "B",
    "explanation": "Up to 40% of ACTH-secreting pituitary microadenomas are occult on MRI, even with high-resolution dynamic contrast-enhanced imaging. The diagnosis of Cushing disease is made biochemically (elevated urinary free cortisol, loss of diurnal variation, failed low-dose dexamethasone suppression, elevated ACTH) rather than by imaging alone. When MRI is negative, inferior petrosal sinus sampling (IPSS) is used to lateralize the ACTH source."
  },
  {
    "id": 56,
    "domain": "Brain Neoplasms and Tumor Mimics",
    "chapter": 6,
    "question": "The 'salt and pepper' pattern on MRI T2-weighted images is characteristic of which extra-axial skull base tumor?",
    "options": {
      "A": "Meningioma with intratumoral calcifications appearing as multiple hypointense foci on T2 images",
      "B": "Paraganglioma (glomus jugulare/tympanicum) with flow voids and hyperintense foci on T2 sequence",
      "C": "Chordoma with characteristic T2 hyperintensity and destructive expansion of the clivus anteriorly",
      "D": "Hemangiopericytoma with heterogeneous enhancement and multiple intratumoral hemorrhages visible"
    },
    "answer": "B",
    "explanation": "The 'salt and pepper' appearance on T2 MRI is pathognomonic for paraganglioma (glomus tumor), where the 'salt' (hyperintense foci) represents slow flow in vascular channels and the 'pepper' (hypointense foci) represents flow voids in high-flow vessels within the highly vascular tumor. Glomus jugulare tumors arise at the jugular foramen and cause pulsatile tinnitus and lower cranial nerve palsies."
  },
  {
    "id": 57,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "A 72-year-old presents 2 hours after acute right hemiplegia. NCCT shows no hemorrhage and no early ischemic changes. CTA shows left MCA M1 occlusion. CT perfusion shows 25 mL infarct core (CBF<30%) and 85 mL penumbra. Is this patient a mechanical thrombectomy candidate per current guidelines?",
    "options": {
      "A": "No, because the time window has exceeded 90 minutes and thrombectomy is contraindicated after this",
      "B": "Yes, mismatch ratio greater than 1.8 and small core meet DAWN/DEFUSE-3 thrombectomy criteria",
      "C": "No, the penumbra volume of 85 mL is too large and indicates infarct core underestimation by CTP",
      "D": "Yes, but only if MRI DWI confirms the CTP-derived infarct core volume before intervention"
    },
    "answer": "B",
    "explanation": "This patient meets criteria for mechanical thrombectomy based on DAWN and DEFUSE-3 trial criteria: small infarct core (<70 mL by DEFUSE-3), significant penumbra, and mismatch ratio >1.8. The 2-hour window is well within the 6-24 hour extended window permitted by these trials with favorable imaging profiles. CTP alone (without confirmatory MRI) is sufficient for treatment decisions per current AHA/ASA guidelines."
  },
  {
    "id": 58,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "Which specific DWI finding within the first 6 hours indicates irreversible infarction versus potentially reversible ischemia?",
    "options": {
      "A": "Low ADC values below 600x10-6 mm2/s correlating with cytotoxic edema and irreversible cell death",
      "B": "Bright DWI signal alone without corresponding ADC confirmation indicating true diffusion restriction",
      "C": "T2 shine-through effect causing elevated DWI signal with normal or elevated ADC in the lesion",
      "D": "Matched DWI and FLAIR hyperintensity indicating infarct age greater than six hours duration"
    },
    "answer": "A",
    "explanation": "Reduced ADC values (typically below 600 x 10-6 mm2/s, with severe restriction below 400) reflect cytotoxic edema with true restricted diffusion, corresponding to irreversible neuronal injury in acute infarction. True diffusion restriction requires BOTH bright DWI and dark ADC (reduced). T2 shine-through shows bright DWI with normal or elevated ADC, representing T2 prolongation rather than true restriction. Low ADC is the gold standard for irreversible core identification."
  },
  {
    "id": 59,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "An 80-year-old presents 8 hours after wake-up stroke with unknown onset time. MRI shows DWI-FLAIR mismatch. Per the WAKE-UP trial, what treatment decision does this finding support?",
    "options": {
      "A": "Mechanical thrombectomy without IV tPA because IV tPA is contraindicated beyond 4.5 hour window",
      "B": "IV alteplase administration because DWI-FLAIR mismatch implies onset within approximately 4.5 hours",
      "C": "Conservative management because unknown onset time is an absolute contraindication to any thrombolysis",
      "D": "Antiplatelet therapy only because the stroke may be embolic with high risk of hemorrhagic transformation"
    },
    "answer": "B",
    "explanation": "The WAKE-UP trial demonstrated that in patients with unknown onset wake-up stroke, DWI-FLAIR mismatch (DWI bright, FLAIR negative) is a surrogate for onset within 4.5 hours, and these patients benefit from IV alteplase with acceptable hemorrhagic transformation rates. This MRI-guided approach extends thrombolysis eligibility to a population previously excluded by time-based criteria. DWI-FLAIR mismatch is now incorporated into international acute stroke treatment guidelines."
  },
  {
    "id": 60,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "A 55-year-old with known atrial fibrillation has a large MCA territory infarct on MRI. Follow-up CT at 48 hours shows petechial hemorrhage within the infarct. How should this finding be classified?",
    "options": {
      "A": "Hemorrhagic transformation type HI1 (petechial hemorrhage) representing benign spontaneous reperfusion",
      "B": "Parenchymal hematoma type PH2 indicating poor outcome requiring urgent neurosurgical consultation",
      "C": "Symptomatic intracerebral hemorrhage requiring immediate reversal of anticoagulation medications",
      "D": "Hemorrhagic venous infarction from cerebral venous thrombosis rather than arterial territory involvement"
    },
    "answer": "A",
    "explanation": "Hemorrhagic transformation of ischemic stroke is classified using the ECASS criteria: HI1 (small petechiae along infarct margins), HI2 (confluent petechiae within infarcted area), PH1 (hematoma <30% of infarct volume), and PH2 (hematoma >30% of infarct volume or beyond the infarct). Petechial hemorrhage within a large MCA infarct is HI1, which is a benign finding representing spontaneous reperfusion. PH2 is associated with clinical deterioration and poor outcomes."
  },
  {
    "id": 61,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "The ASPECTS (Alberta Stroke Program Early CT Score) system divides the MCA territory into how many regions, and what score indicates a large infarct core?",
    "options": {
      "A": "Divided into 6 regions on axial CT; score below 4 indicates large infarct core with poor prognosis",
      "B": "Divided into 10 regions on axial CT; score 6 or below indicates large core and poor prognosis",
      "C": "Divided into 10 regions on axial CT; score below 4 indicates small infarct core favorable for thrombectomy",
      "D": "Divided into 8 regions on axial CT; score below 6 indicates penumbra without established infarct core"
    },
    "answer": "B",
    "explanation": "ASPECTS divides the MCA territory into 10 regions (caudate, lentiform nucleus, internal capsule, insular ribbon, and 6 cortical MCA territories M1-M6). Starting at 10 (normal), 1 point is subtracted for each region with early ischemic change. A score of 6 or below indicates a large established infarct core and is associated with poor outcomes; scores below 6 were historically used to exclude patients from thrombectomy, though current trials use perfusion imaging for selection."
  },
  {
    "id": 62,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "Which imaging sign on non-contrast CT is pathognomonic for acute basilar artery occlusion?",
    "options": {
      "A": "Dense basilar artery sign showing hyperdensity of the basilar artery on non-contrast CT",
      "B": "Posterior fossa hypodensity involving the pons, cerebellum, and occipital lobes bilaterally",
      "C": "Loss of insular ribbon sign indicating involvement of the insular cortex from posterior circulation",
      "D": "Hyperdensity in the ambient cistern indicating subarachnoid hemorrhage from basilar rupture"
    },
    "answer": "A",
    "explanation": "The dense basilar artery sign on non-contrast CT represents hyperdensity of the basilar artery due to acute thrombus within the vessel lumen, analogous to the dense MCA sign in anterior circulation strokes. It is a highly specific sign for basilar artery occlusion and warrants emergent CTA for confirmation. Basilar artery occlusion carries a very high mortality and disability rate without urgent recanalization therapy."
  },
  {
    "id": 63,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "A 65-year-old presents with sudden onset diplopia, dysphagia, and left facial numbness with right limb ataxia. MRI DWI shows restricted diffusion in the left lateral medulla. What is the diagnosis?",
    "options": {
      "A": "Left posterior inferior cerebellar artery (PICA) infarct causing lateral medullary (Wallenberg) syndrome",
      "B": "Left anterior inferior cerebellar artery (AICA) infarct causing lateral pontine syndrome symptoms",
      "C": "Basilar artery occlusion causing bilateral pontine infarction with crossed neurological deficits",
      "D": "Left vertebral artery dissection causing cervical spinal cord infarction with ascending deficits"
    },
    "answer": "A",
    "explanation": "Lateral medullary (Wallenberg) syndrome results from infarction of the lateral medulla, most commonly due to vertebral artery or PICA occlusion. Classic features include ipsilateral facial numbness, Horner syndrome, dysphagia, hoarseness, and contralateral body pain/temperature loss. The DWI lesion in the left lateral medulla confirms this diagnosis. PICA supplies the lateral medulla in most patients, though the vertebral artery itself is often the causative vessel."
  },
  {
    "id": 64,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "On CT perfusion, the infarct core in acute MCA stroke is best estimated by which threshold parameter?",
    "options": {
      "A": "Relative CBF less than 30% of contralateral hemisphere representing irreversible ischemic core",
      "B": "Relative MTT prolonged greater than 145% of contralateral hemisphere indicating ischemic core",
      "C": "Absolute CBV below 2.0 mL/100g representing tissue below the threshold for autoregulation",
      "D": "Tmax greater than 6 seconds indicating ischemic penumbra at risk but not established core"
    },
    "answer": "A",
    "explanation": "Per the RAPID automated perfusion software validation studies and clinical trial protocols, the infarct core is best estimated by relative CBF less than 30% of the contralateral hemisphere. This threshold correlates with irreversible cellular injury in the absence of reperfusion. Tmax >6 seconds identifies hypoperfused tissue (including both core and penumbra). The mismatch between rCBF<30% (core) and Tmax>6s (hypoperfusion) estimates the salvageable penumbra."
  },
  {
    "id": 65,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "Dissection of the internal carotid artery typically occurs at which location and produces which characteristic MRI finding?",
    "options": {
      "A": "At the carotid bifurcation in the neck with atherosclerotic plaque and luminal irregularity on CTA",
      "B": "In the extracranial cervical ICA with a crescentic T1 hyperintense intramural hematoma on fat-sat MRI",
      "C": "At the petrous ICA with asymmetric narrowing and periosteal reaction on CT of the skull base",
      "D": "At the cavernous ICA with carotid-cavernous fistula formation causing proptosis and chemosis"
    },
    "answer": "B",
    "explanation": "ICA dissection most commonly occurs in the extracranial cervical segment, often spontaneously or after minor trauma. The characteristic MRI finding is a crescentic T1 hyperintense intramural hematoma (subacute methemoglobin) surrounding a narrowed true lumen on fat-saturated T1 axial images, creating the 'crescent sign.' Fat saturation is essential to distinguish intramural hematoma from adjacent fat. CTA shows smooth tapering stenosis or occlusion."
  },
  {
    "id": 66,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "Posterior reversible encephalopathy syndrome (PRES) most characteristically involves which brain regions, and what does the term 'reversible' refer to clinically?",
    "options": {
      "A": "Frontal and temporal lobes with permanent deficits in most patients after appropriate treatment",
      "B": "Posterior parietal and occipital lobes with T2/FLAIR vasogenic edema that resolves with treatment",
      "C": "Bilateral basal ganglia and thalami with cytotoxic edema pattern on DWI in most patients",
      "D": "Brainstem and cerebellum exclusively with hemorrhagic transformation in severe untreated cases"
    },
    "answer": "B",
    "explanation": "PRES characteristically involves the posterior cerebral regions (parieto-occipital lobes) with bilateral T2/FLAIR hyperintensity representing vasogenic edema from failed cerebrovascular autoregulation. The term 'reversible' refers to resolution of edema and symptoms with treatment of the underlying cause (hypertension, eclampsia, immunosuppressive therapy). ADC values are typically elevated (vasogenic edema), distinguishing PRES from cytotoxic edema. Cases with restricted diffusion carry worse prognosis."
  },
  {
    "id": 67,
    "domain": "Cerebrovascular Disease and Stroke",
    "chapter": 7,
    "question": "A 78-year-old presents with embolic occlusion of the right posterior cerebral artery (PCA). Which visual field defect and memory impairment pattern is expected from right PCA territory infarction?",
    "options": {
      "A": "Right homonymous hemianopia with alexia without agraphia from dominant hemisphere involvement",
      "B": "Left homonymous hemianopia with possible anterograde amnesia from hippocampal and calcarine involvement",
      "C": "Bitemporal hemianopia from posterior chiasm compression by the infarcted occipital cortex area",
      "D": "Left monocular visual loss from left optic nerve ischemia due to right PCA territory watershed infarction"
    },
    "answer": "B",
    "explanation": "Right PCA territory infarction typically produces left homonymous hemianopia (from right calcarine cortex ischemia) and anterograde amnesia if the right hippocampus and mesial temporal lobe are involved. The right PCA supplies the right calcarine cortex, right occipital lobe, right mesial temporal lobe including the hippocampus, and thalamus. Bilateral PCA infarction causes cortical blindness. Left PCA infarction in dominant hemisphere can cause alexia without agraphia."
  },
  {
    "id": 68,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "On non-contrast CT, a spontaneous hypertensive intracerebral hemorrhage appears as a hyperdense mass. After 7-10 days, what change in density is expected as the hematoma evolves?",
    "options": {
      "A": "Increasing hyperdensity from continued clot retraction and protein concentration over time",
      "B": "Progressive isodensity as hemoglobin breakdown products reduce CT attenuation value toward brain density",
      "C": "Peripheral hypodensity from early liquefaction with persistent central hyperdensity remaining",
      "D": "Uniform hypodensity throughout the lesion from rapid clot lysis and fluid replacement by plasma"
    },
    "answer": "B",
    "explanation": "Intracerebral hemorrhage on CT evolves predictably: hyperacute (<24h, heterogeneous), acute (1-3 days, homogeneous hyperdense ~60-80 HU), early subacute (3-7 days, begins to become isodense from periphery), late subacute (1-4 weeks, isodense to brain), chronic (months, hypodense/encephalomalacic). At 7-10 days, hemoglobin breakdown reduces CT attenuation toward isodensity, making hematomas potentially isodense to brain."
  },
  {
    "id": 69,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "The 'spot sign' on CTA of the head in acute intracerebral hemorrhage indicates what, and what is its clinical significance?",
    "options": {
      "A": "Active contrast extravasation within the hematoma predicting hematoma expansion and poor outcome",
      "B": "Calcification within the hematoma wall indicating a cavernous malformation as the underlying cause",
      "C": "Underlying arteriovenous malformation as the bleeding source requiring urgent angiographic evaluation",
      "D": "Venous pooling from cortical vein thrombosis adjacent to the hemorrhage requiring anticoagulation"
    },
    "answer": "A",
    "explanation": "The spot sign on CTA represents active contrast extravasation within an acute intracerebral hematoma, indicating ongoing or imminent hematoma expansion. It is the strongest imaging predictor of hematoma growth, which occurs in 30-40% of ICH patients within 24 hours. The spot sign identifies a high-risk population that may benefit from hemostatic therapy. It is characterized by a focus of enhancement within the hematoma on delayed CTA phases."
  },
  {
    "id": 70,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "A 75-year-old normotensive patient presents with a lobar intracerebral hemorrhage in the right parietal lobe. SWI shows multiple additional cortical/subcortical microhemorrhages. What is the most likely etiology?",
    "options": {
      "A": "Hypertensive hemorrhage with deep microhemorrhages in the basal ganglia and posterior fossa",
      "B": "Cerebral amyloid angiopathy with lobar microhemorrhages and cortical superficial siderosis",
      "C": "Cavernous malformation with popcorn morphology and hemosiderin ring on SWI sequence",
      "D": "Coagulopathy from anticoagulation therapy causing multiple simultaneous hemorrhagic lesions"
    },
    "answer": "B",
    "explanation": "Cerebral amyloid angiopathy (CAA) is characterized by amyloid deposition in cortical and leptomeningeal vessels, predisposing to lobar hemorrhages predominantly in elderly normotensive patients. SWI shows multiple cortical and subcortical microhemorrhages in a lobar distribution, along with cortical superficial siderosis (hemosiderin deposits in superficial cortical layers). The Boston criteria require imaging evidence of multiple lobar hemorrhages/microhemorrhages for probable CAA diagnosis."
  },
  {
    "id": 71,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "A 55-year-old hypertensive patient develops sudden onset left hemiplegia. CT shows a hyperdense mass in the right basal ganglia (putamen). What is the most likely mechanism of hemorrhage?",
    "options": {
      "A": "Rupture of a saccular aneurysm at the MCA bifurcation causing deep parenchymal hemorrhage",
      "B": "Rupture of Charcot-Bouchard microaneurysms in small penetrating arteries from chronic hypertension",
      "C": "Hemorrhagic transformation of an acute ischemic infarct in the lenticulostriate artery territory",
      "D": "Rupture of a cavernous malformation in the basal ganglia causing deep intracerebral hemorrhage"
    },
    "answer": "B",
    "explanation": "Hypertensive intracerebral hemorrhage results from rupture of Charcot-Bouchard microaneurysms that form in small penetrating arteries subjected to chronically elevated blood pressure. The putamen is the most common location (35-50%), followed by thalamus, cerebellum, pons, and lobar cortex. The lenticulostriate arteries supplying the basal ganglia are particularly susceptible to hypertensive damage. Imaging cannot definitively distinguish Charcot-Bouchard rupture from lipohyalinosis-related hemorrhage."
  },
  {
    "id": 72,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "On MRI, what is the sequence of signal changes in an intracerebral hematoma from hyperacute to chronic stage?",
    "options": {
      "A": "T1: iso-dark-bright-dark, T2: bright-dark-bright-dark representing oxyhemoglobin to hemosiderin evolution",
      "B": "T1: iso-iso-bright-dark, T2: bright-dark-bright-dark from intracellular to extracellular hemoglobin",
      "C": "T1: dark-dark-bright-bright, T2: bright-bright-dark-dark from hypo- to hyperintensity over time",
      "D": "T1: iso-bright-bright-iso, T2: bright-bright-dark-bright from different stages of hemoglobin breakdown"
    },
    "answer": "B",
    "explanation": "ICH MRI evolution: Hyperacute (oxyhemoglobin, T1 iso, T2 bright); Acute (intracellular deoxyhemoglobin, T1 iso/dark, T2 dark); Early subacute (intracellular methemoglobin, T1 bright, T2 dark); Late subacute (extracellular methemoglobin, T1 bright, T2 bright); Chronic (hemosiderin, T1 dark, T2 dark with ring). The progression from intracellular to extracellular hemoglobin and oxidative state changes explains these signal patterns on MRI."
  },
  {
    "id": 73,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "A 45-year-old with no vascular risk factors presents with a spontaneous cerebellar hemorrhage. CTA is negative. What is the recommended next imaging step to identify an underlying structural cause?",
    "options": {
      "A": "Repeat CT head in 6 weeks when hematoma has resolved, then perform MRI with contrast",
      "B": "Perform digital subtraction angiography immediately regardless of CTA findings for definitive evaluation",
      "C": "Follow-up MRI with gadolinium after hematoma resolution at 4-8 weeks to reveal underlying lesion",
      "D": "Lumbar puncture to evaluate for infectious endocarditis as a cause of septic embolic hemorrhage"
    },
    "answer": "C",
    "explanation": "In young patients with spontaneous lobar or cerebellar hemorrhage without identified cause on CTA, follow-up MRI with gadolinium at 4-8 weeks after hematoma resolution is recommended to identify underlying lesions (AVM, cavernoma, PCNSL) that may be masked by the acute hematoma. Cavernous malformations and low-flow vascular malformations may be obscured by acute blood. DSA may be warranted if MRI remains negative in high-suspicion cases."
  },
  {
    "id": 74,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "Which CT finding in an acute intracerebral hemorrhage suggests the presence of an underlying coagulopathy or ongoing bleeding?",
    "options": {
      "A": "Perfectly round uniform hyperdensity without fluid level suggesting single acute bleed episode",
      "B": "Fluid-fluid level with dependent hyperdense layer and non-dependent hypodense layer in hematoma",
      "C": "Perilesional hypodensity representing vasogenic edema within the first hour of hemorrhage onset",
      "D": "Small satellite hyperdense foci around the main hematoma indicating cavernous malformation origin"
    },
    "answer": "B",
    "explanation": "A fluid-fluid level within an acute intracerebral hematoma, with a dependent hyperdense sedimented clot layer and a non-dependent hypodense plasma/serum layer, suggests either coagulopathy (unclotted blood due to clotting factor deficiency) or ongoing active hemorrhage. This finding should prompt evaluation for anticoagulation, thrombocytopenia, or other coagulation disorders. It is distinct from the uniform hyperdensity of a clotted hematoma."
  },
  {
    "id": 75,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "The ICH Score is a validated clinical grading tool for predicting 30-day mortality in ICH. Which imaging parameter is included in the ICH Score calculation?",
    "options": {
      "A": "CT angiography spot sign presence predicting hematoma expansion and mortality in ICH patients",
      "B": "ICH volume (greater or less than 30 mL) and infratentorial versus supratentorial location on CT",
      "C": "Number of microhemorrhages on SWI indicating CAA severity and future hemorrhage risk",
      "D": "Presence of midline shift greater than 5 mm indicating mass effect and herniation risk"
    },
    "answer": "B",
    "explanation": "The ICH Score (Hemphill et al.) includes: GCS score (0-2 points), ICH volume on CT (>30 mL = 1 point), intraventricular extension (1 point), infratentorial origin (1 point), and age ≥80 years (1 point). Total score 0-6 correlates with 30-day mortality from 0% (score 0) to >90% (score 5-6). ICH volume is calculated using the ABC/2 method on CT. The spot sign is not included in the original ICH Score."
  },
  {
    "id": 76,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "A patient on warfarin with INR 4.2 develops an acute thalamic hemorrhage. Which immediate management action is most critical from the imaging standpoint?",
    "options": {
      "A": "Repeat CT in 6 hours to assess hematoma stability before deciding on reversal agent administration",
      "B": "Urgent reversal of anticoagulation with 4-factor PCC given high risk of hematoma expansion",
      "C": "Emergent decompressive craniectomy for thalamic hemorrhage regardless of neurological status currently",
      "D": "Transfer to neuroradiology suite for emergent CTA to identify spot sign before reversal therapy"
    },
    "answer": "B",
    "explanation": "Warfarin-associated ICH with supratherapeutic INR (4.2) carries extremely high risk of hematoma expansion and mortality. Urgent reversal with 4-factor prothrombin complex concentrate (4F-PCC) is superior to fresh frozen plasma for rapid INR correction and is the recommended immediate treatment. Vitamin K is also administered for sustained reversal. Hematoma expansion in anticoagulated patients is more common and severe, making rapid reversal the highest-priority management."
  },
  {
    "id": 77,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 8,
    "question": "A 40-year-old woman presents with thunderclap headache. CT head is negative. CSF shows xanthochromia. CTA is negative. What is the next most appropriate imaging step?",
    "options": {
      "A": "Repeat CT head with thin sections through the skull base to identify small subarachnoid hemorrhage",
      "B": "MRI brain with FLAIR to detect sulcal hyperintensity and gradient echo for superficial siderosis",
      "C": "Digital subtraction angiography to exclude an aneurysm missed on CTA with high diagnostic accuracy",
      "D": "MR angiography of the intracranial vessels as a non-invasive alternative to conventional angiography"
    },
    "answer": "C",
    "explanation": "In SAH with thunderclap headache, positive xanthochromia, and negative CTA, DSA remains the gold standard next step because CTA may miss small aneurysms, particularly those less than 3 mm, aneurysms at vessel origins, or perforating artery aneurysms. The sensitivity of CTA is approximately 92-98% but is not 100%. DSA provides superior spatial resolution for aneurysm detection and can also reveal vasospasm, non-aneurysmal perimesencephalic SAH pattern, or vascular malformations."
  },
  {
    "id": 78,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "A saccular aneurysm is identified at the anterior communicating artery. Which measurement is most important for determining rupture risk and treatment decision-making?",
    "options": {
      "A": "Aneurysm neck diameter determining the feasibility of coil embolization versus surgical clipping",
      "B": "Maximum dome diameter with threshold of 7 mm associated with significantly increased rupture risk",
      "C": "Dome-to-neck ratio greater than 2 indicating favorable morphology for endovascular coiling treatment",
      "D": "Neck-to-dome ratio with ratio greater than 1 indicating wide-necked aneurysm requiring stent assistance"
    },
    "answer": "B",
    "explanation": "Maximum dome diameter is the most critical measurement for rupture risk stratification. The ISUIA (International Study of Unruptured Intracranial Aneurysms) data identified 7 mm as a threshold above which rupture risk increases significantly for anterior circulation aneurysms. Aneurysms less than 7 mm in the anterior circulation have a low annual rupture risk (~0.1%). Posterior circulation and PCoA aneurysms have higher rupture risk at smaller sizes. Dome-to-neck ratio guides treatment approach."
  },
  {
    "id": 79,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "On non-contrast CT, aneurysmal subarachnoid hemorrhage most often distributes blood in which pattern that differs from perimesencephalic SAH?",
    "options": {
      "A": "Focal hyperdensity in the prepontine cistern only, suggesting non-aneurysmal perimesencephalic bleeding",
      "B": "Diffuse SAH filling all basal cisterns, sylvian fissures, and potentially the ventricular system",
      "C": "Unilateral convexal SAH restricted to one sulcus suggesting cortical artery rupture without aneurysm",
      "D": "Subdural hematoma component with subarachnoid blood indicating complex traumatic SAH mechanism"
    },
    "answer": "B",
    "explanation": "Aneurysmal SAH characteristically produces diffuse subarachnoid blood filling the basal cisterns (suprasellar, ambiens, quadrigeminal), sylvian fissures, and interpeduncular fossa, with possible intraventricular extension. Perimesencephalic SAH is restricted to the perimesencephalic cisterns (prepontine, ambient) and does not fill the sylvian fissures, indicating a non-aneurysmal venous origin with benign prognosis. This distribution distinction is critical for triage and angiographic workup."
  },
  {
    "id": 80,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "The Fisher Grade and Modified Fisher Grade for SAH on CT are used to predict which complication?",
    "options": {
      "A": "30-day mortality from rebleeding based on aneurysm size and location on initial imaging",
      "B": "Risk of delayed cerebral ischemia from cerebral vasospasm based on CT blood distribution",
      "C": "Need for surgical clipping versus endovascular coiling based on aneurysm morphology on CTA",
      "D": "Development of hydrocephalus requiring ventriculostomy based on intraventricular blood volume"
    },
    "answer": "B",
    "explanation": "The Fisher Grade (1-4) and Modified Fisher Grade (0-4) classify the amount and distribution of subarachnoid blood on initial CT to predict the risk of delayed cerebral ischemia (DCI) from vasospasm, which typically occurs days 4-14 post-SAH. Modified Fisher Grade 3 (thick cisternal SAH with IVH) and Grade 4 (thick SAH without IVH) carry the highest vasospasm risk. The Modified Fisher Grade improves prediction of symptomatic vasospasm over the original."
  },
  {
    "id": 81,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "A patient develops delayed neurological deterioration on day 8 after aneurysmal SAH. CTA shows bilateral MCA and ACA vasospasm. What is the primary treatment modality?",
    "options": {
      "A": "Repeat surgical clipping to relieve mass effect from subarachnoid blood causing vasospasm",
      "B": "Triple-H therapy (hypertension, hypervolemia, hemodilution) or induced hypertension with oral nimodipine",
      "C": "Immediate anticoagulation with IV heparin to prevent thrombosis in vasospastic arterial segments",
      "D": "Emergent angioplasty without medical management for any visible vasospasm on angiographic imaging"
    },
    "answer": "B",
    "explanation": "Treatment of delayed cerebral ischemia from vasospasm includes induced hypertension (currently preferred over full triple-H therapy) with oral nimodipine (which improves outcomes but does not reliably reverse angiographic vasospasm). Interventional angioplasty (balloon or chemical with papaverine/verapamil) is reserved for medically refractory vasospasm. Nimodipine is the only agent proven to improve neurological outcomes after SAH and is given routinely for 21 days post-SAH."
  },
  {
    "id": 82,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "Which aneurysm morphological feature on 3D rotational angiography is most associated with increased rupture risk?",
    "options": {
      "A": "Smooth dome surface without daughter sacs or lobulations and a single-lobed configuration",
      "B": "Presence of daughter sacs, blebs, or lobulations indicating regions of focal wall weakening",
      "C": "Aneurysm located at the basilar tip rather than the anterior communicating artery bifurcation",
      "D": "Aspect ratio (height-to-neck ratio) less than 1.6 indicating stable hemodynamic conditions within dome"
    },
    "answer": "B",
    "explanation": "Morphological features associated with increased rupture risk include presence of daughter sacs (blebs), lobulations, and irregular surface contour, which represent focal areas of maximal wall stress and thinning where rupture initiates. An aspect ratio (height-to-neck) greater than 1.6 is also associated with higher risk. Smooth-walled aneurysms have lower rupture rates. These features guide treatment decisions for unruptured aneurysms along with size and location."
  },
  {
    "id": 83,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "Following endovascular coil embolization of a ruptured aneurysm, which imaging finding on follow-up angiography most warrants retreatment?",
    "options": {
      "A": "Complete occlusion (Raymond class I) with no residual neck or dome filling on follow-up imaging",
      "B": "Residual neck filling (Raymond class II) with progressive coil compaction and dome recanalization",
      "C": "Minimal residual neck opacification (Raymond class II) that remains stable on sequential follow-up",
      "D": "Pericoil hemodynamic artifact (Raymond class III) representing non-filling space within the aneurysm"
    },
    "answer": "B",
    "explanation": "The Raymond-Roy occlusion classification grades aneurysm occlusion: Class I (complete), Class II (residual neck), Class III (residual aneurysm). Progressive coil compaction with dome recanalization or growth of residual neck (Raymond class III or worsening Class II) on follow-up angiography warrants retreatment due to ongoing rupture risk. Stable small residual necks may be observed. MRA or DSA follow-up at 6 months, 18 months, and 5 years is standard after coiling."
  },
  {
    "id": 84,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "A 60-year-old presents with isolated oculomotor nerve (CN III) palsy with pupillary involvement. CTA of the head is ordered emergently. What is the suspected aneurysm location?",
    "options": {
      "A": "Posterior communicating artery aneurysm compressing CN III at the posterior communicating artery origin",
      "B": "Anterior communicating artery aneurysm compressing the optic chiasm and superior orbital fissure",
      "C": "Middle cerebral artery bifurcation aneurysm compressing the CN III fascicles within the midbrain",
      "D": "Superior cerebellar artery aneurysm compressing CN III at the level of the tentorial hiatus"
    },
    "answer": "A",
    "explanation": "Posterior communicating artery (PCoA) aneurysms are the classic cause of compressive CN III palsy with pupillary involvement (complete CN III palsy). The PCoA aneurysm directly compresses the superficial fibers of CN III that carry pupillomotor information. Pupil-involving CN III palsy is a neurological emergency requiring emergent CTA/DSA to exclude aneurysm. Pupil-sparing CN III palsy is more typical of microvascular ischemic etiology (diabetic)."
  },
  {
    "id": 85,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "Which non-contrast CT finding in SAH has been reported to occasionally mimic subarachnoid hemorrhage and should be recognized as a potential pitfall?",
    "options": {
      "A": "Hyperdense straight sinus from dehydration-related elevation of hematocrit causing sinus hyperdensity",
      "B": "Meningeal enhancement on pre-contrast CT from leptomeningeal carcinomatosis mimicking acute SAH",
      "C": "Hyperdense basal cisterns from diffuse leptomeningeal carcinomatosis or bacterial meningitis",
      "D": "Normal vascular pulsation artifact creating beam-hardening effects at the skull base on CT"
    },
    "answer": "C",
    "explanation": "Leptomeningeal carcinomatosis and bacterial meningitis can cause hyperdense basal cisterns on non-contrast CT, mimicking subarachnoid hemorrhage. Elevated protein content in carcinomatous meningitis increases CT attenuation. High hematocrit from dehydration or polycythemia also increases vessel density. Clinical context, MRI with post-contrast FLAIR, and CSF analysis help differentiate these entities. Recognizing these SAH mimics prevents unnecessary angiographic workup."
  },
  {
    "id": 86,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "What is the significance of identifying a sentinel headache in the history preceding a confirmed SAH diagnosis?",
    "options": {
      "A": "Sentinel headaches indicate prior minor rupture or aneurysm wall stress events occurring days before major SAH",
      "B": "Sentinel headaches represent migraine aura preceding aneurysm expansion but not minor bleeding events",
      "C": "Sentinel headaches exclude venous sinus thrombosis as a cause of the subarachnoid hemorrhage",
      "D": "Sentinel headaches indicate vasospasm has already occurred before the major rupture event happened"
    },
    "answer": "A",
    "explanation": "Sentinel (warning) headaches occur in approximately 30-50% of patients before major aneurysmal SAH and represent minor leakage or sudden aneurysm expansion ('warning leak'). They are typically described as the worst headache of the patient's life, often sudden onset. Recognition is critical because CT sensitivity for minor SAH decreases after 24-48 hours. Missed sentinel headaches are a significant medicolegal issue; all patients with 'worst headache of life' require CT and LP if CT is negative."
  },
  {
    "id": 87,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 9,
    "question": "A flow diverter device (e.g., Pipeline embolization device) is deployed for a large cavernous ICA aneurysm. What is the expected imaging appearance on follow-up CTA at 12 months?",
    "options": {
      "A": "Complete immediate occlusion visible on post-procedure DSA confirming aneurysm exclusion from circulation",
      "B": "Progressive thrombosis and shrinkage of the aneurysm sac with preservation of the parent artery lumen",
      "C": "Artifact-free visualization of aneurysm thrombosis without any metallic artifact from the device",
      "D": "Rapid complete occlusion within 48 hours following device deployment across the aneurysm neck"
    },
    "answer": "B",
    "explanation": "Flow diverters (Pipeline embolization device) work by redirecting flow away from the aneurysm, causing progressive thrombosis and fibrosis of the aneurysm sac over weeks to months, while maintaining parent artery patency. Complete occlusion may take 6-12 months. Follow-up CTA or MRA shows progressive aneurysm thrombosis and sac shrinkage. This is distinct from coil embolization, which immediately excludes the aneurysm but with risk of compaction and recanalization."
  },
  {
    "id": 88,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "A 25-year-old presents with a first-time seizure. MRI shows a right temporal lesion with a 'popcorn' appearance on T2 with a hemosiderin ring on SWI and no enhancement. What is the most likely diagnosis?",
    "options": {
      "A": "Arteriovenous malformation with a nidus of abnormal vessels and high-flow arteriovenous shunting",
      "B": "Cavernous malformation (cavernoma) with layered blood products and hemosiderin rim on SWI",
      "C": "Developmental venous anomaly with radially arranged medullary veins draining to a central collector",
      "D": "Capillary telangiectasia appearing as faint enhancement in the pons without mass effect or edema"
    },
    "answer": "B",
    "explanation": "Cavernous malformations (cavernomas) are angiographically occult vascular malformations with a classic 'popcorn' appearance on MRI reflecting blood products of varying ages (from multiple microhemorrhages), surrounded by a complete hemosiderin ring (black on T2/SWI). They do not enhance and are not visible on DSA. They present with seizures, headaches, or focal deficits. SWI is the most sensitive sequence for detecting cavernomas, identifying many that are invisible on conventional sequences."
  },
  {
    "id": 89,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "The Spetzler-Martin grading system for brain AVMs includes which three parameters to determine surgical risk?",
    "options": {
      "A": "AVM size, eloquence of adjacent brain, and presence of deep venous drainage scoring 1-5 points",
      "B": "AVM nidus morphology, feeding artery number, and patient age predicting surgical complication rate",
      "C": "AVM location, flow velocity on DSA, and history of prior hemorrhage determining treatment approach",
      "D": "AVM size, deep perforator supply, and cortical versus subcortical location grading surgical risk"
    },
    "answer": "A",
    "explanation": "The Spetzler-Martin grading system scores AVMs 1-5 based on: size (small <3 cm = 1, medium 3-6 cm = 2, large >6 cm = 3), eloquence of adjacent brain (non-eloquent = 0, eloquent = 1), and venous drainage pattern (superficial only = 0, deep = 1). Higher grades correlate with higher surgical morbidity and mortality. Grades I-II are generally favorable for resection; Grade IV-V carry prohibitive surgical risk. Grade III represents an intermediate category requiring individualized decision-making."
  },
  {
    "id": 90,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "A developmental venous anomaly (DVA) is identified on MRI. Which co-existing vascular malformation is most commonly associated with DVAs and should be sought on imaging?",
    "options": {
      "A": "Arteriovenous malformation sharing the same venous drainage territory as the developmental venous anomaly",
      "B": "Cavernous malformation in the same drainage territory as the developmental venous anomaly",
      "C": "Capillary telangiectasia within the brainstem adjacent to the developmental venous anomaly location",
      "D": "Dural arteriovenous fistula sharing venous drainage with the developmental venous anomaly sinus"
    },
    "answer": "B",
    "explanation": "DVAs are associated with cavernous malformations in the same drainage territory in approximately 20-30% of cases. This association is thought to occur because DVAs create venous hypertension in their territory, which may precipitate cavernoma formation. When a DVA is identified, careful evaluation of the surrounding parenchyma on SWI for cavernomas is essential, as cavernomas carry hemorrhage and seizure risk while DVAs themselves are generally benign and should not be treated."
  },
  {
    "id": 91,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "A dural arteriovenous fistula (dAVF) with cortical venous drainage is classified as Cognard type III or higher. Why is this classification clinically critical?",
    "options": {
      "A": "Higher Cognard grades indicate arterial supply from the internal carotid system requiring surgical treatment",
      "B": "Cortical venous drainage indicates retrograde venous hypertension with high risk of ICH and venous infarction",
      "C": "Cognard grade III indicates involvement of the transverse sinus requiring anticoagulation therapy only",
      "D": "Higher grades indicate progressive enlargement requiring annual imaging surveillance without intervention"
    },
    "answer": "B",
    "explanation": "Dural AVFs with cortical venous drainage (Cognard III-V, Borden type II-III) are considered aggressive lesions because retrograde cortical venous hypertension markedly increases the risk of intracranial hemorrhage and venous infarction. Annual ICH risk in Cognard III-V lesions is 1.8-10.4%, compared to near-zero risk in types without cortical drainage. These lesions require urgent treatment (endovascular or surgical), while low-grade dAVFs (Cognard I-IIa without cortical drainage) can be observed."
  },
  {
    "id": 92,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "A capillary telangiectasia is most commonly located in which brain region and what is its characteristic imaging appearance?",
    "options": {
      "A": "Cerebral cortex with faint brush-like enhancement and no surrounding hemosiderin on SWI imaging",
      "B": "Pons with faint brush-like enhancement on post-contrast MRI and normal or minimal SWI signal",
      "C": "Basal ganglia with punctate enhancement and prominent SWI blooming indicating microhemorrhage",
      "D": "Corpus callosum with linear enhancement along perivascular spaces and minimal mass effect"
    },
    "answer": "B",
    "explanation": "Capillary telangiectasias are most common in the pons (followed by cerebellum and spinal cord) and appear as faint brush-like or stippled enhancement on post-contrast MRI without mass effect, edema, or significant T2 signal abnormality. They typically show minimal or no SWI signal change unless associated with a cavernoma. They are benign incidental findings that do not require treatment or follow-up imaging in most cases."
  },
  {
    "id": 93,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "On MR angiography, which finding most specifically identifies an AVM nidus rather than a normal vascular structure or tumor?",
    "options": {
      "A": "Tangled mass of abnormal vessels without interposed capillary bed showing early arteriovenous shunting",
      "B": "Single dominant feeding artery with distal vessel enlargement and high-flow signal on time-of-flight MRA",
      "C": "Venous enhancement on early arterial phase of DSA indicating high-flow arteriovenous connection",
      "D": "Absence of normal parenchyma within the vascular tangle and early draining vein opacification"
    },
    "answer": "A",
    "explanation": "An AVM nidus consists of a tangled mass of abnormal arteriovenous connections without an interposed capillary bed, allowing direct arteriovenous shunting. This results in early venous filling on DSA (pathognomonic) and a tangle of abnormal vessels on MRA that does not follow normal vascular architecture. The absence of a normal capillary bed means nidal vessels are not separated by normal brain parenchyma, distinguishing AVM from tumor vascularity."
  },
  {
    "id": 94,
    "domain": "Intracranial Hemorrhage and Vascular Malformations",
    "chapter": 10,
    "question": "Cerebral cavernous malformations can be familial. Which genetic mutation is most commonly associated with familial cavernous malformations presenting as multiple lesions?",
    "options": {
      "A": "NF2 gene mutation causing bilateral schwannomas, multiple meningiomas, and occasional cavernomas",
      "B": "CCM1 (KRIT1), CCM2 (MGC4607), or CCM3 (PDCD10) gene mutations in autosomal dominant inheritance",
      "C": "VHL gene mutation causing hemangioblastomas, clear cell renal carcinoma, and pheochromocytoma",
      "D": "TSC1/TSC2 gene mutations causing cortical tubers, subependymal nodules, and multiple cavernomas"
    },
    "answer": "B",
    "explanation": "Familial cerebral cavernous malformations are caused by autosomal dominant mutations in CCM1 (KRIT1, ~50%), CCM2 (MGC4607, ~20%), or CCM3 (PDCD10, ~10%) genes. Familial CCM is characterized by multiple cavernomas (sometimes hundreds) on MRI, in contrast to sporadic CCM which is typically solitary. Hispanic individuals of Mexican descent have a high prevalence of the CCM1 Q455X founder mutation. Genetic counseling and family screening are recommended when familial CCM is suspected."
  },
  {
    "id": 95,
    "domain": "Traumatic Brain Injury",
    "chapter": 11,
    "question": "A 25-year-old restrained driver is brought to the ED after a high-speed MVA. CT shows a biconvex hyperdense extra-axial collection over the right temporal-parietal region with midline shift. What is the most likely diagnosis and typical arterial source?",
    "options": {
      "A": "Subdural hematoma from bridging vein rupture typically crescent-shaped and crossing suture lines",
      "B": "Epidural hematoma from middle meningeal artery laceration after temporal bone fracture in trauma",
      "C": "Subarachnoid hemorrhage from cortical artery rupture in the right sylvian fissure from impact",
      "D": "Traumatic contusion with hemorrhagic transformation in the right temporal lobe from coup injury"
    },
    "answer": "B",
    "explanation": "Epidural hematoma (EDH) classically presents as a biconvex (lenticular) hyperdense extra-axial collection that does not cross suture lines (bound by periosteal dura). It most commonly results from middle meningeal artery laceration associated with temporal bone fracture. The classic lucid interval followed by rapid neurological deterioration reflects arterial bleeding under pressure. EDH carries high mortality without urgent surgical evacuation but excellent outcomes with timely treatment."
  },
  {
    "id": 96,
    "domain": "Traumatic Brain Injury",
    "chapter": 11,
    "question": "A 75-year-old on aspirin presents 3 weeks after a minor fall with progressive cognitive decline. CT shows a crescentic subdural collection that appears isodense to gray matter. What is the temporal stage of this collection?",
    "options": {
      "A": "Acute subdural hematoma (within 3 days) with hyperdense blood relative to brain parenchyma on CT",
      "B": "Subacute subdural hematoma (3 days to 3 weeks) becoming isodense as hemoglobin breaks down",
      "C": "Chronic subdural hematoma (greater than 3 weeks) with hypodense/isodense mixed collection present",
      "D": "Acute-on-chronic subdural from rebleeding into a pre-existing hypodense chronic collection on CT"
    },
    "answer": "B",
    "explanation": "Subdural hematomas evolve on CT from hyperdense (acute, <3 days), to isodense (subacute, 3 days to 3 weeks), to hypodense (chronic, >3 weeks). An isodense subdural in an elderly patient 3 weeks after trauma represents the subacute stage when hemoglobin breakdown reduces CT attenuation to approach brain density. This isodense appearance can be easily missed; indirect signs include midline shift, sulcal effacement, and loss of gray-white junction. MRI with T1/T2 is much more sensitive."
  },
  {
    "id": 97,
    "domain": "Traumatic Brain Injury",
    "chapter": 11,
    "question": "Which type of herniation pattern is associated with downward displacement of the uncus over the tentorial notch causing ipsilateral CN III palsy and contralateral hemiplegia?",
    "options": {
      "A": "Subfalcine herniation with cingulate gyrus displacement under the falx causing ACA territory infarction",
      "B": "Uncal (transtentorial) herniation with uncus displacing into the tentorial notch compressing CN III",
      "C": "Tonsillar herniation with cerebellar tonsils descending through the foramen magnum compressing brainstem",
      "D": "Central transtentorial herniation with bilateral diencephalic downward displacement of the brainstem"
    },
    "answer": "B",
    "explanation": "Uncal herniation occurs when the medial temporal lobe (uncus) is displaced inferomedially over the tentorium into the tentorial notch. This compresses CN III (pupil dilation, ptosis, ophthalmoplegia) ipsilaterally and the contralateral cerebral peduncle against the tentorial edge (Kernohan notch phenomenon, causing ipsilateral hemiplegia as a false localizing sign). CT shows obliteration of the suprasellar and perimesencephalic cisterns."
  },
  {
    "id": 98,
    "domain": "Traumatic Brain Injury",
    "chapter": 11,
    "question": "Diffuse axonal injury (DAI) is best detected on which MRI sequence, and in which brain regions does Grade III DAI characteristically involve?",
    "options": {
      "A": "T2 FLAIR sequence; Grade III DAI involves the brainstem, specifically the dorsolateral midbrain",
      "B": "Gradient echo T2* sequence; Grade III DAI involves only the corpus callosum body and splenium",
      "C": "Standard T1 sequence; Grade III DAI involves the cortical gray-white junction and basal ganglia",
      "D": "Diffusion-weighted imaging; Grade III DAI involves the anterior commissure and fornix complex"
    },
    "answer": "A",
    "explanation": "DAI (now called traumatic axonal injury) is best detected on SWI/GRE and DWI. The Adams grading of DAI: Grade I (gray-white junction, especially frontal/temporal lobes), Grade II (Grade I plus corpus callosum, especially posterior body/splenium), Grade III (Grade I+II plus dorsolateral midbrain/upper pons). Grade III involves the brainstem and carries the worst prognosis. SWI detects microhemorrhagic shear injuries, while DWI detects non-hemorrhagic axonal swelling."
  },
  {
    "id": 99,
    "domain": "Traumatic Brain Injury",
    "chapter": 11,
    "question": "A 20-year-old football player sustains a second head impact 4 days after an initial concussion before symptom resolution. CT shows diffuse cerebral edema. This catastrophic pattern is most consistent with which syndrome?",
    "options": {
      "A": "Second impact syndrome with dysregulation of cerebral autoregulation and diffuse malignant brain swelling",
      "B": "Diffuse axonal injury from cumulative axonal shear forces from two consecutive rotational injuries",
      "C": "Chronic traumatic encephalopathy from repeated subconcussive head impacts over athletic career",
      "D": "Cerebral contusion with delayed hemorrhagic transformation presenting as diffuse hyperdensity on CT"
    },
    "answer": "A",
    "explanation": "Second impact syndrome (SIS) is a rare but catastrophic condition where a second head injury before complete recovery from a first concussion triggers loss of cerebral autoregulation, resulting in diffuse malignant brain swelling and cerebral edema. CT typically shows diffuse cerebral edema with effacement of sulci and cisterns. Mortality is reported up to 50%, and survivors often have severe disability. SIS is the primary rationale for return-to-play protocols in sports medicine."
  },
  {
    "id": 100,
    "domain": "Traumatic Brain Injury",
    "chapter": 11,
    "question": "On non-contrast CT following head trauma, coup-contrecoup injury pattern refers to cerebral contusions in which locations relative to the site of impact?",
    "options": {
      "A": "Coup injury occurs at the impact site and contrecoup injury occurs at the site directly opposite impact",
      "B": "Both coup and contrecoup injuries occur at the impact site but in different tissue planes of the brain",
      "C": "Coup injury occurs at the contrecoup site while the contrecoup injury occurs at the impact site itself",
      "D": "Coup injury involves the white matter and contrecoup injury involves the gray matter at impact site"
    },
    "answer": "A",
    "explanation": "Coup-contrecoup injury describes contusions at the site of impact (coup) and at the diametrically opposite side of the brain (contrecoup). Contrecoup injuries typically result from brain acceleration-deceleration against the inner skull table and are often more severe than coup injuries. The orbitofrontal and anterior temporal regions are most susceptible to contrecoup injury due to irregular bony surfaces. CT shows hemorrhagic contusions as hyperdense foci with surrounding edema."
  },
  {
    "id": 101,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "A 45-year-old immunocompetent patient presents with fever, headache, and focal neurologic deficits. MRI shows a ring-enhancing lesion in the right frontal lobe with restricted diffusion in the center. What is the most likely diagnosis?",
    "options": {
      "A": "Pyogenic brain abscess with central pus and restricted diffusion on DWI",
      "B": "High-grade glioblastoma with central necrosis and peripheral enhancement",
      "C": "Metastatic lesion with hemorrhagic necrosis and surrounding vasogenic edema",
      "D": "Tumefactive MS plaque with incomplete ring enhancement and open border"
    },
    "answer": "A",
    "explanation": "Brain abscesses characteristically show restricted diffusion (bright DWI, dark ADC) in the central cavity due to viscous pus containing bacteria and inflammatory cells. Necrotic tumors typically show facilitated diffusion centrally. The combination of ring enhancement, restricted diffusion, and clinical infection strongly supports pyogenic abscess."
  },
  {
    "id": 102,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "HSV encephalitis most commonly affects which brain region, and what is the characteristic MRI finding on T2/FLAIR imaging?",
    "options": {
      "A": "Medial temporal lobes and insular cortex showing hyperintense signal on T2/FLAIR",
      "B": "Basal ganglia and thalami demonstrating symmetric T2 hyperintensity bilaterally",
      "C": "Posterior fossa cerebellum and brainstem with patchy T2 signal abnormality",
      "D": "Frontal and parietal lobes with multifocal T2 hyperintense white matter lesions"
    },
    "answer": "A",
    "explanation": "HSV-1 encephalitis has a predilection for the limbic system, involving the medial temporal lobes, insular cortex, and inferior frontal gyri, reflecting spread along olfactory pathways. T2/FLAIR shows hyperintensity in these regions, often asymmetric. Early DWI restriction may be present. This distribution is highly characteristic and should prompt empiric acyclovir treatment."
  },
  {
    "id": 103,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "A ring-enhancing lesion in an HIV-positive patient with CD4 count of 80 cells/µL shows eccentric target sign on T2 MRI. What is the most likely diagnosis?",
    "options": {
      "A": "Cerebral toxoplasmosis with eccentric target sign and predilection for basal ganglia",
      "B": "Primary CNS lymphoma with homogeneous enhancement and periventricular location",
      "C": "Cryptococcal abscess with gelatinous pseudocysts in perivascular spaces bilaterally",
      "D": "Progressive multifocal leukoencephalopathy with confluent white matter involvement"
    },
    "answer": "A",
    "explanation": "The eccentric target sign—a hypointense nodule eccentrically placed within a ring-enhancing lesion—is highly specific for cerebral toxoplasmosis in HIV-positive patients. Toxoplasma has a predilection for the basal ganglia and corticomedullary junction. Primary CNS lymphoma is the main differential but typically shows homogeneous enhancement and is thallium-avid on SPECT."
  },
  {
    "id": 104,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "What MRI spectroscopy finding best distinguishes a pyogenic brain abscess from a necrotic brain tumor?",
    "options": {
      "A": "Elevated succinate, acetate, and amino acids with absent or markedly reduced NAA",
      "B": "Elevated choline-to-creatine ratio with lipid-lactate peak in the necrotic center",
      "C": "Prominent lipid peak with decreased choline consistent with tumor necrosis pattern",
      "D": "Elevated glutamate and glutamine peaks indicating neuronal metabolic dysfunction"
    },
    "answer": "A",
    "explanation": "Brain abscesses on MR spectroscopy show characteristic peaks of succinate, acetate, and amino acids (valine, leucine, isoleucine) produced by anaerobic bacteria, with absent or markedly reduced NAA. These amino acid peaks at 0.9 ppm are highly specific for pyogenic abscess. Necrotic tumors typically show elevated choline and lipid-lactate without these bacterial metabolites."
  },
  {
    "id": 105,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "A patient with untreated bacterial meningitis develops communicating hydrocephalus. What is the primary mechanism causing this complication?",
    "options": {
      "A": "Inflammatory exudate obstructing CSF resorption at the arachnoid granulations",
      "B": "Cerebral edema compressing the cerebral aqueduct and obstructing CSF flow",
      "C": "Choroid plexitis increasing CSF production beyond normal absorptive capacity",
      "D": "Venous sinus thrombosis reducing venous pressure gradient for CSF drainage"
    },
    "answer": "A",
    "explanation": "Communicating hydrocephalus in bacterial meningitis results from inflammatory exudate and fibrosis impairing CSF resorption at the arachnoid granulations along the superior sagittal sinus. All ventricles enlarge uniformly because CSF production continues but absorption is blocked. This is distinct from obstructive hydrocephalus, which involves a focal block in CSF circulation pathways."
  },
  {
    "id": 106,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "Cryptococcal meningitis in immunocompromised patients characteristically shows which finding on brain MRI?",
    "options": {
      "A": "Gelatinous pseudocysts in perivascular spaces of basal ganglia on T2 imaging",
      "B": "Diffuse meningeal enhancement with basilar exudates on post-contrast T1 imaging",
      "C": "Cortical ribbon-like restricted diffusion indicating encephalitis involvement pattern",
      "D": "Ring-enhancing lesions in temporal lobes with surrounding T2 signal abnormality"
    },
    "answer": "A",
    "explanation": "Cryptococcus neoformans produces gelatinous pseudocysts (also called cryptococcomas) that distend perivascular (Virchow-Robin) spaces, particularly in the basal ganglia and midbrain. These appear as T2-hyperintense, T1-hypointense, non-enhancing cystic lesions along vascular spaces. The 'soap bubble' appearance on imaging is characteristic of cryptococcal CNS infection."
  },
  {
    "id": 107,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "A patient with subacute onset of seizures and ring-enhancing cystic lesions at the gray-white junction has lived in a developing country. What diagnosis should be considered first?",
    "options": {
      "A": "Neurocysticercosis with colloidal vesicular stage cysts showing scolex and ring enhancement",
      "B": "Pyogenic brain abscesses from hematogenous seeding of the gray-white junction",
      "C": "Metastatic disease with multiple ring-enhancing lesions at gray-white junction",
      "D": "Cerebral toxoplasmosis with multiple enhancing lesions in basal ganglia regions"
    },
    "answer": "A",
    "explanation": "Neurocysticercosis is the most common parasitic CNS infection worldwide and a leading cause of new-onset seizures in developing countries. The colloidal vesicular stage shows ring-enhancing cysts; identification of the scolex (dot within cyst) is pathognomonic. Lesions in various stages of evolution (vesicular, colloidal, granular, calcified) may coexist, distinguishing it from metastases."
  },
  {
    "id": 108,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "On CT, a brain abscess typically demonstrates which specific density characteristic of the abscess wall?",
    "options": {
      "A": "Smooth, thin, uniformly enhancing capsule that is thinner on the medial ventricular side",
      "B": "Thick irregular enhancing wall with internal solid nodules and satellite lesions",
      "C": "Calcified rim surrounding the abscess with central hypodense necrotic contents",
      "D": "Isodense mass with homogeneous enhancement and no identifiable internal architecture"
    },
    "answer": "A",
    "explanation": "Brain abscesses characteristically form a smooth, thin capsule that enhances uniformly. The medial wall (toward ventricle) is thinner than the lateral wall due to differences in blood supply—white matter has less vascularity than cortex. This asymmetry explains why abscesses preferentially rupture medially into ventricles, causing ventriculitis, a potentially fatal complication."
  },
  {
    "id": 109,
    "domain": "CNS Infection and Inflammation",
    "chapter": 12,
    "question": "Which imaging feature best differentiates cerebral tuberculoma from pyogenic brain abscess on MRI?",
    "options": {
      "A": "T2-hypointense rim and central T2 hypointensity indicating solid caseating granuloma",
      "B": "Restricted diffusion throughout the lesion on DWI with bright ADC map signal",
      "C": "Prominent surrounding vasogenic edema disproportionate to the lesion size seen",
      "D": "Multiple lesions at gray-white junction with uniform ring enhancement pattern"
    },
    "answer": "A",
    "explanation": "Tuberculomas with solid caseation (non-liquefied) show a T2-hypointense center (due to paramagnetic free radicals from macrophages) and T2-hypointense rim, distinguishing them from pyogenic abscesses which show T2-hyperintense pus centrally. Tuberculomas may show the 'target sign' with central T2 hypointensity. They typically do not show the restricted diffusion characteristic of pyogenic abscesses."
  },
  {
    "id": 110,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "A 25-year-old woman presents with psychiatric symptoms, seizures, and decreased consciousness. CSF shows lymphocytic pleocytosis. Which antibody is most likely responsible for this autoimmune encephalitis?",
    "options": {
      "A": "Anti-NMDA receptor antibody targeting GluN1 subunit causing hyperkinetic encephalitis",
      "B": "Anti-LGI1 antibody causing faciobrachial dystonic seizures in older male patients",
      "C": "Anti-CASPR2 antibody associated with Morvan syndrome and peripheral neuropathy",
      "D": "Anti-AMPA receptor antibody causing subacute memory impairment and psychiatric symptoms"
    },
    "answer": "A",
    "explanation": "Anti-NMDAR encephalitis is the most common autoimmune encephalitis and predominantly affects young women. It presents with a classic progression: psychiatric prodrome, seizures, movement disorders, autonomic instability, and decreased consciousness. Associated with ovarian teratoma in approximately 50% of young women. MRI may be normal or show T2/FLAIR signal in medial temporal lobes, cortex, or basal ganglia."
  },
  {
    "id": 111,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "Faciobrachial dystonic seizures (FBDS) occurring before limbic encephalitis are pathognomonic for which autoimmune antibody?",
    "options": {
      "A": "Anti-LGI1 antibody causing brief unilateral facial and arm dystonic movements",
      "B": "Anti-NMDAR antibody causing orofacial dyskinesias and stereotyped movements",
      "C": "Anti-CASPR2 antibody causing neuromyotonia and peripheral nerve hyperexcitability",
      "D": "Anti-GABA-B antibody causing early prominent seizures and limbic involvement"
    },
    "answer": "A",
    "explanation": "Faciobrachial dystonic seizures are the hallmark of LGI1 antibody encephalitis. These brief (<3 second) unilateral facial and arm dystonic jerks occur up to 100 times per day and often precede the limbic encephalitis phase. Recognition is critical because early immunotherapy can prevent progression. MRI may show T2/FLAIR hyperintensity in hippocampi and basal ganglia, with the latter being characteristic of LGI1 encephalitis."
  },
  {
    "id": 112,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "Which MRI finding is most characteristic of anti-LGI1 limbic encephalitis in the subacute phase?",
    "options": {
      "A": "T2/FLAIR hyperintensity in hippocampi and basal ganglia without contrast enhancement",
      "B": "Bilateral medial temporal lobe T2 hyperintensity with diffusion restriction acutely",
      "C": "Leptomeningeal enhancement with cortical FLAIR signal abnormality throughout",
      "D": "Periventricular white matter lesions with ovoid morphology and perpendicular orientation"
    },
    "answer": "A",
    "explanation": "Anti-LGI1 encephalitis uniquely shows T2/FLAIR hyperintensity in both the hippocampi AND basal ganglia (particularly the striatum), which helps distinguish it from other autoimmune encephalitides. The basal ganglia involvement correlates with the faciobrachial dystonic seizures. Contrast enhancement is typically absent or minimal. Hippocampal atrophy may develop chronically."
  },
  {
    "id": 113,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "A 65-year-old man with lung cancer develops limbic encephalitis. Which paraneoplastic antibody is most commonly associated with small cell lung carcinoma?",
    "options": {
      "A": "Anti-Hu (ANNA-1) antibody targeting neuronal nuclear RNA-binding proteins",
      "B": "Anti-Yo (PCA-1) antibody causing cerebellar degeneration in ovarian cancer",
      "C": "Anti-Ri (ANNA-2) antibody causing opsoclonus-myoclonus and brainstem involvement",
      "D": "Anti-CV2 antibody causing sensory neuropathy and cerebellar ataxia presentation"
    },
    "answer": "A",
    "explanation": "Anti-Hu (ANNA-1) is the most common paraneoplastic antibody and is strongly associated with small cell lung carcinoma. It targets RNA-binding proteins in neuronal nuclei and causes a sensory neuronopathy or limbic encephalitis. Unlike synaptic autoantibodies, anti-Hu is considered a cytotoxic marker—neuronal damage is typically irreversible, and tumor treatment is the primary intervention."
  },
  {
    "id": 114,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "Anti-CASPR2 antibody encephalitis is most commonly associated with which clinical syndrome?",
    "options": {
      "A": "Morvan syndrome with neuromyotonia, autonomic instability, and CNS hyperexcitability",
      "B": "Limbic encephalitis with severe amnesia and minimal peripheral nervous system involvement",
      "C": "Anti-NMDAR-like syndrome with psychiatric features and movement disorder prominent",
      "D": "Cerebellar ataxia with rapid progression and association with thymoma or lung cancer"
    },
    "answer": "A",
    "explanation": "Anti-CASPR2 encephalitis spans the spectrum of neuromyotonia (peripheral), Morvan syndrome (peripheral + central), and limbic encephalitis. Morvan syndrome—the combination of neuromyotonia, autonomic dysfunction, sleep disturbance, and CNS symptoms—is specifically associated with CASPR2 antibodies. Unlike most autoimmune encephalitides, CASPR2 predominantly affects older men and has a paraneoplastic association with thymoma."
  },
  {
    "id": 115,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "On FDG-PET imaging, anti-NMDAR encephalitis typically shows which metabolic pattern?",
    "options": {
      "A": "Frontal and parietal hypometabolism with relative occipital hypermetabolism on FDG-PET",
      "B": "Medial temporal lobe hypermetabolism bilaterally with normal overlying cortex pattern",
      "C": "Diffuse cortical hypometabolism with preserved subcortical and cerebellar metabolism",
      "D": "Basal ganglia hypermetabolism with frontal hypometabolism on FDG-PET scan"
    },
    "answer": "A",
    "explanation": "Anti-NMDAR encephalitis shows a characteristic FDG-PET pattern of frontal and parietal hypometabolism with relative occipital hypermetabolism, sometimes called 'posterior cortical hypermetabolism.' This pattern differs from neurodegenerative diseases. FDG-PET is more sensitive than MRI in anti-NMDAR encephalitis, with abnormalities present in up to 80% of cases even when MRI is normal."
  },
  {
    "id": 116,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "Which antibody is associated with autoimmune encephalitis and thymoma, causing subacute cerebellar ataxia predominantly in women?",
    "options": {
      "A": "Anti-Yo (PCA-1) antibody causing paraneoplastic cerebellar degeneration with ataxia",
      "B": "Anti-Hu antibody causing sensory neuropathy with associated cerebellar involvement",
      "C": "Anti-VGCC antibody causing Lambert-Eaton myasthenic syndrome and cerebellar ataxia",
      "D": "Anti-GABA-B antibody causing seizures and limbic encephalitis with ataxia"
    },
    "answer": "A",
    "explanation": "Anti-Yo (PCA-1) causes paraneoplastic cerebellar degeneration, predominantly in middle-aged women, associated with ovarian and breast cancers (not thymoma). However, MRI shows cerebellar atrophy in established cases. Cerebellar FDG-PET shows hypermetabolism early and hypometabolism late. The cerebellar degeneration is typically irreversible due to Purkinje cell loss, distinguishing it from treatable autoimmune cerebellar ataxia."
  },
  {
    "id": 117,
    "domain": "CNS Infection and Inflammation",
    "chapter": 13,
    "question": "Which CSF finding most strongly supports autoimmune limbic encephalitis over viral encephalitis?",
    "options": {
      "A": "Normal or mildly elevated protein with mild pleocytosis and positive neural antibodies",
      "B": "Markedly elevated opening pressure with xanthochromia on visual inspection of CSF",
      "C": "High red blood cell count with hemorrhagic CSF consistent with herpes encephalitis",
      "D": "Very high protein greater than 500 mg/dL with low glucose indicating bacterial meningitis"
    },
    "answer": "A",
    "explanation": "Autoimmune encephalitis typically shows mild CSF abnormalities—mild lymphocytic pleocytosis (<100 cells/µL) and mildly elevated protein—with detection of the causative neural antibody confirming the diagnosis. In contrast, viral encephalitis may show higher pleocytosis, and HSV encephalitis shows RBCs and hemorrhagic changes on MRI. The key distinguishing feature is detection of the specific neural antibody in CSF or serum."
  },
  {
    "id": 118,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "According to the 2017 McDonald Criteria updated in 2025, dissemination in space (DIS) requires lesions in at least how many of the four characteristic CNS regions?",
    "options": {
      "A": "Two of four regions: periventricular, cortical/juxtacortical, infratentorial, or spinal cord",
      "B": "Three of four regions: periventricular, deep white matter, brainstem, or cerebellar regions",
      "C": "All four regions must have at least one lesion for dissemination in space diagnosis",
      "D": "One region with at least three lesions is sufficient for dissemination in space criteria"
    },
    "answer": "A",
    "explanation": "Per the McDonald Criteria, DIS requires one or more T2 lesions in at least 2 of 4 characteristic MS locations: periventricular, cortical/juxtacortical, infratentorial (brainstem/cerebellar), or spinal cord. The 2025 update incorporated cortical lesions more prominently. Symptomatic lesions count toward DIS. This framework allows diagnosis after a first clinical event (CIS) if MRI criteria are met."
  },
  {
    "id": 119,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "What is the Dawson fingers sign in multiple sclerosis and why does it occur in this location?",
    "options": {
      "A": "Periventricular plaques oriented perpendicular to ventricles along medullary veins on sagittal MRI",
      "B": "Ovoid lesions in corpus callosum seen on axial T2 images oriented along the callosal fibers",
      "C": "Juxtacortical U-fiber lesions bridging cortex and white matter on FLAIR imaging",
      "D": "Infratentorial lesions in the middle cerebellar peduncles with T2 signal abnormality"
    },
    "answer": "A",
    "explanation": "Dawson fingers are periventricular MS plaques that extend perpendicular to the lateral ventricles, best seen on sagittal FLAIR imaging. They occur along medullary (perivenular) veins because MS demyelination is perivenous. This orientation follows the course of penetrating veins draining toward the ventricles. This pattern is highly characteristic of MS and not seen in other white matter diseases."
  },
  {
    "id": 120,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "A patient with MS has a large (>2 cm) tumefactive demyelinating lesion with incomplete ring enhancement. Which feature helps distinguish it from high-grade glioma?",
    "options": {
      "A": "Open ring enhancement with opening toward cortex and central vein sign on susceptibility imaging",
      "B": "Complete ring enhancement with absent central vein and elevated choline on spectroscopy",
      "C": "Marked surrounding vasogenic edema disproportionate to the lesion size and mass effect",
      "D": "Homogeneous T2 signal throughout the lesion without internal heterogeneity or necrosis"
    },
    "answer": "A",
    "explanation": "Tumefactive MS classically shows an 'open ring' or 'incomplete ring' enhancement pattern with the open side facing the cortex (toward gray matter, which demyelinates more slowly). The central vein sign—a small vein running through the center of white matter lesions on SWI—is present in MS lesions but not in tumors or metastases, providing an additional distinguishing feature with high specificity."
  },
  {
    "id": 121,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "NMOSD (Neuromyelitis Optica Spectrum Disorder) is characterized by which spinal cord MRI finding that distinguishes it from MS?",
    "options": {
      "A": "Longitudinally extensive transverse myelitis spanning three or more vertebral segments",
      "B": "Short-segment lateral column lesions involving one to two vertebral levels in cord",
      "C": "Posterior column lesions at cervicothoracic junction with T2 hyperintensity pattern",
      "D": "Peripheral rim lesions in spinal cord white matter with dorsal predominance seen"
    },
    "answer": "A",
    "explanation": "NMOSD characteristically causes longitudinally extensive transverse myelitis (LETM) spanning ≥3 vertebral segments, often with central cord involvement and cord swelling acutely. In contrast, MS typically causes short-segment (<2 vertebral levels), peripherally located, asymmetric cord lesions. In NMOSD, AQP4-IgG antibody targets astrocyte water channels, causing more severe axonal damage and poorer recovery than MS."
  },
  {
    "id": 122,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "Area postrema syndrome (intractable hiccups and nausea) is a core clinical characteristic of which demyelinating disease?",
    "options": {
      "A": "NMOSD with AQP4-IgG antibody causing dorsal medullary lesion at the area postrema",
      "B": "Multiple sclerosis with brainstem plaque involving the dorsal medullary area postrema",
      "C": "MOGAD causing bilateral optic neuritis and dorsal medullary T2 lesion pattern",
      "D": "Anti-MOG encephalitis causing cortical encephalitis with area postrema involvement"
    },
    "answer": "A",
    "explanation": "Area postrema syndrome—intractable hiccups, nausea, and vomiting—is a core clinical criterion for NMOSD. AQP4 is highly expressed in the area postrema (a circumventricular organ on the floor of the fourth ventricle), making it a primary target for AQP4-IgG antibody. MRI shows T2/FLAIR signal abnormality in the dorsal medulla at this location, which is pathognomonic for NMOSD when combined with AQP4-IgG positivity."
  },
  {
    "id": 123,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "MOGAD (MOG antibody disease) differs from AQP4-positive NMOSD in which important imaging characteristic?",
    "options": {
      "A": "Better lesion resolution on follow-up MRI and conus medullaris involvement in myelitis",
      "B": "More severe cord lesions with T1 hypointensity indicating worse axonal damage pattern",
      "C": "Exclusively optic nerve involvement without any spinal cord or brain lesions occurring",
      "D": "Symmetric bilateral thalamic lesions distinguishing it from both MS and AQP4-NMOSD"
    },
    "answer": "A",
    "explanation": "MOGAD lesions show better resolution on follow-up MRI compared to AQP4-NMOSD, reflecting less severe tissue destruction. The spinal cord lesions in MOGAD tend to involve the conus medullaris and show a lumbosacral predilection, differing from the cervical and thoracic cord predominance in AQP4-NMOSD. MOGAD also more commonly causes fluffy optic nerve enhancement involving the optic nerve sheath."
  },
  {
    "id": 124,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "The central vein sign on susceptibility-weighted imaging (SWI) supports MS diagnosis. What is its approximate specificity for MS lesions?",
    "options": {
      "A": "Approximately 90% specificity for MS when more than 40% of lesions show central vein",
      "B": "Approximately 60% specificity for MS compared to other white matter disease causes",
      "C": "Approximately 50% specificity limiting its utility as a standalone diagnostic feature",
      "D": "Approximately 99% specificity making it sufficient alone for definitive MS diagnosis"
    },
    "answer": "A",
    "explanation": "The central vein sign has approximately 90% specificity for MS when a proportion threshold (>40% or absolute number threshold) of lesions show the sign. The perivenular pathogenesis of MS means most plaques form around small veins. The 'rule of six' or proportion-based thresholds improve specificity. This sign helps distinguish MS from NMOSD, small vessel disease, and migraine-related white matter changes."
  },
  {
    "id": 125,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "Gadolinium-enhancing lesions in MS indicate which pathophysiologic process and typically persist for how long?",
    "options": {
      "A": "Active blood-brain barrier breakdown from acute inflammation, lasting approximately 4-8 weeks",
      "B": "Permanent disruption of blood-brain barrier indicating irreversible axonal damage occurred",
      "C": "Chronic active demyelination with slowly expanding lesion rim lasting many months",
      "D": "Remyelination phase with restored myelin attracting inflammatory cells for many months"
    },
    "answer": "A",
    "explanation": "Gadolinium enhancement in MS reflects active blood-brain barrier disruption during acute inflammation, typically lasting 4-8 weeks without treatment. Enhancement indicates disease activity and correlates with clinical relapse. Persistent enhancement beyond 3 months should prompt reconsideration of diagnosis. The 'slowly expanding lesion' with chronic active demyelination shows peripheral iron rim on SWI but typically does not show gadolinium enhancement."
  },
  {
    "id": 126,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "Balö concentric sclerosis is a rare demyelinating variant characterized by which pathognomonic MRI pattern?",
    "options": {
      "A": "Alternating rings of T2 hyperintense demyelination and relatively preserved myelin on MRI",
      "B": "Large solitary lesion with homogeneous T2 signal and minimal surrounding edema seen",
      "C": "Butterfly pattern across corpus callosum with symmetric bilateral hemispheric involvement",
      "D": "Multiple small ring-enhancing lesions clustered in white matter without mass effect"
    },
    "answer": "A",
    "explanation": "Balö concentric sclerosis shows concentric alternating rings of demyelination (T2 hyperintense) and preserved myelin (relatively T2 hypointense), creating a 'onion-skin' or 'target' pattern on MRI. This pattern reflects waves of demyelination alternating with tissue-protective responses. It can appear tumefactive and may initially be confused with a tumor. Despite its aggressive imaging appearance, some patients respond well to treatment."
  },
  {
    "id": 127,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "Which MRI sequence is most sensitive for detecting cortical/juxtacortical MS lesions that are incorporated into the 2025 McDonald Criteria?",
    "options": {
      "A": "3D FLAIR with magnetization transfer contrast at 3T providing superior cortical lesion detection",
      "B": "Standard 2D T2 TSE sequence at 1.5T for routine clinical cortical lesion assessment",
      "C": "Diffusion-weighted imaging for acute cortical lesions with cytotoxic edema pattern",
      "D": "Post-contrast T1 sequence showing enhancement in active cortical demyelinating plaques"
    },
    "answer": "A",
    "explanation": "3D FLAIR with magnetization transfer contrast (MTC-FLAIR) at 3T significantly improves cortical and juxtacortical lesion detection in MS compared to standard 2D sequences. Cortical lesions are difficult to detect due to CSF-cortex contrast issues, but 3T with optimized sequences substantially increases sensitivity. Detection of cortical lesions is clinically important as they correlate with cognitive impairment and disability in MS."
  },
  {
    "id": 128,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 14,
    "question": "ADEM (Acute Disseminated Encephalomyelitis) differs from MS in which key imaging characteristic?",
    "options": {
      "A": "Large, bilateral, poorly marginated T2 lesions involving deep gray matter after infection or vaccination",
      "B": "Periventricular ovoid lesions perpendicular to ventricles with chronic progressive course pattern",
      "C": "Lesions exclusively in corpus callosum and periventricular white matter without gray matter",
      "D": "Lesions of varying age with T1 hypointense black holes indicating chronic ongoing activity"
    },
    "answer": "A",
    "explanation": "ADEM typically shows large (>1-2 cm), bilateral, asymmetric, poorly marginated T2/FLAIR lesions involving white matter and deep gray matter (basal ganglia, thalami), following infection or vaccination. All lesions are approximately the same age (monophasic). In contrast, MS shows periventricular ovoid lesions perpendicular to ventricles, with lesions of different ages. Deep gray matter involvement strongly favors ADEM over MS."
  },
  {
    "id": 129,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "CADASIL (Cerebral Autosomal Dominant Arteriopathy with Subcortical Infarcts and Leukoencephalopathy) shows which pathognomonic MRI finding?",
    "options": {
      "A": "T2 hyperintensity in external capsule and anterior temporal pole white matter on MRI",
      "B": "Symmetric periventricular white matter signal with sparing of subcortical U-fibers",
      "C": "Cortical microinfarcts at gray-white junction with surrounding restricted diffusion",
      "D": "Posterior predominant white matter signal abnormality involving parieto-occipital regions"
    },
    "answer": "A",
    "explanation": "CADASIL (NOTCH3 mutation) characteristically involves the external capsule and anterior temporal pole white matter—findings with high sensitivity and specificity. The anterior temporal pole involvement is the most specific finding (95% specificity) and is unusual in other small vessel diseases. External capsule involvement is highly sensitive. The combination of anterior temporal and external capsule T2 hyperintensity strongly suggests CADASIL."
  },
  {
    "id": 130,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "Adrenoleukodystrophy (X-linked ALD) in boys typically shows T2 signal abnormality beginning in which white matter region?",
    "options": {
      "A": "Posterior parieto-occipital white matter and splenium of corpus callosum initially",
      "B": "Frontal white matter and genu of corpus callosum with anterior to posterior progression",
      "C": "Cerebellar white matter with symmetric posterior fossa involvement progressing anteriorly",
      "D": "Internal capsule and corticospinal tracts with descending motor system predominance"
    },
    "answer": "A",
    "explanation": "X-linked ALD (ABCD1 mutation) in boys classically starts in the posterior white matter—parieto-occipital regions and splenium of corpus callosum—and progresses anteriorly. A characteristic active inflammatory zone of enhancement is present at the advancing edge of demyelination, with a more central zone of burned-out gliosis. This posterior-to-anterior progression distinguishes ALD from metachromatic leukodystrophy, which starts anteriorly."
  },
  {
    "id": 131,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "Binswanger disease (subcortical arteriosclerotic encephalopathy) shows white matter changes in which distribution?",
    "options": {
      "A": "Periventricular and subcortical white matter changes with sparing of U-fibers and anterior temporal poles",
      "B": "Anterior temporal pole and external capsule T2 hyperintensity with lacunar infarcts",
      "C": "Symmetric posterior cerebral white matter involvement with cortical laminar necrosis",
      "D": "Deep cerebellar white matter with sparing of cerebral hemispheric white matter involvement"
    },
    "answer": "A",
    "explanation": "Binswanger disease shows confluent periventricular and subcortical white matter T2/FLAIR hyperintensity related to chronic small vessel ischemia, typically sparing the subcortical U-fibers (which have better vascular supply from cortical vessels). The anterior temporal poles—which are involved in CADASIL—are typically spared in Binswanger disease, helping distinguish the two. Associated lacunar infarcts and microbleeds on SWI are common."
  },
  {
    "id": 132,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "Metachromatic leukodystrophy (MLD) on brain MRI characteristically shows which pattern of white matter involvement?",
    "options": {
      "A": "Symmetric anterior periventricular white matter T2 hyperintensity with tigroid or leopard pattern",
      "B": "Posterior white matter predominance starting in parieto-occipital regions spreading anteriorly",
      "C": "Subcortical U-fiber involvement with relative periventricular white matter sparing pattern",
      "D": "Unilateral white matter signal with mass-like appearance and surrounding inflammatory change"
    },
    "answer": "A",
    "explanation": "MLD (arylsulfatase A deficiency) shows a characteristic 'tigroid' or 'leopard skin' pattern of T2 hyperintensity—islands of relatively preserved myelin within abnormal white matter. It begins in the periventricular and deep frontal white matter (anterior predominance), distinguishing it from X-linked ALD which starts posteriorly. The U-fibers are typically spared early. Cerebellar white matter involvement is also common."
  },
  {
    "id": 133,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "Alexander disease is caused by mutation in which gene and shows which characteristic MRI pattern?",
    "options": {
      "A": "GFAP gene mutation causing frontal predominant white matter signal with basal ganglia T2 change",
      "B": "ABCD1 gene mutation causing posterior predominant white matter signal with enhancement",
      "C": "ARSA gene mutation causing anterior periventricular white matter signal abnormality",
      "D": "NOTCH3 gene mutation causing external capsule and temporal pole white matter signal"
    },
    "answer": "A",
    "explanation": "Alexander disease results from GFAP (glial fibrillary acidic protein) mutations causing astrocyte dysfunction with accumulation of Rosenthal fibers. MRI shows frontal predominant white matter T2 hyperintensity (anterior-to-posterior progression), basal ganglia and thalamic signal abnormality, and characteristic periventricular rimming of T1 hyperintensity/T2 hypointensity. This anterior-to-posterior gradient distinguishes Alexander disease from other leukodystrophies."
  },
  {
    "id": 134,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "Vanishing white matter disease (CACH syndrome) is characterized by which imaging finding on MRI?",
    "options": {
      "A": "Progressive white matter T2 signal becoming CSF-isointense as myelin is replaced by fluid",
      "B": "Cavitating white matter lesions in the frontal lobes with rapid MRI change over weeks",
      "C": "Alternating bands of normal and abnormal signal giving a tigroid appearance on MRI",
      "D": "Subcortical cysts in frontal and temporal regions with periventricular white matter signal"
    },
    "answer": "A",
    "explanation": "Vanishing white matter disease (EIF2B mutations) shows progressive cavitation of white matter that eventually becomes isointense to CSF on all sequences—literally the white matter 'vanishes.' FLAIR shows the white matter signal gradually becoming suppressed like CSF. This represents replacement of myelin by fluid-filled cavities. Episodes of rapid deterioration triggered by fever or minor head trauma are characteristic."
  },
  {
    "id": 135,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "PRES (Posterior Reversible Encephalopathy Syndrome) most commonly affects which brain regions and reflects which underlying mechanism?",
    "options": {
      "A": "Posterior parieto-occipital regions due to failed autoregulation with vasogenic edema",
      "B": "Anterior frontal lobes due to selective vulnerability of frontal vascular territories",
      "C": "Deep gray matter due to small vessel disease from hypertensive arteriolopathy",
      "D": "Brainstem and cerebellum exclusively due to vertebrobasilar territory predilection"
    },
    "answer": "A",
    "explanation": "PRES predominantly affects the posterior parieto-occipital regions due to relative lack of sympathetic innervation in the posterior cerebral circulation, impairing autoregulatory vasoconstriction during hypertension. This leads to vasogenic edema (T2/FLAIR hyperintensity, facilitated diffusion on ADC). FLAIR shows cortical and subcortical signal; DWI/ADC distinguishes vasogenic (bright ADC) from cytotoxic (dark ADC) edema, predicting reversibility."
  },
  {
    "id": 136,
    "domain": "White Matter and Demyelinating Disease",
    "chapter": 15,
    "question": "Which MRI finding distinguishes Krabbe disease (globoid cell leukodystrophy) from other leukodystrophies?",
    "options": {
      "A": "T2 hyperintensity in thalami and dentate nuclei with posterior white matter predominance",
      "B": "Frontal white matter T2 signal with periventricular rimming of T1 hyperintensity",
      "C": "Tigroid pattern of white matter T2 signal sparing periventricular deep white matter",
      "D": "Bilateral symmetric basal ganglia T2 hyperintensity with sparing of white matter"
    },
    "answer": "A",
    "explanation": "Krabbe disease (galactocerebrosidase deficiency) characteristically involves the thalami and dentate nuclei (T2 hyperintense or T1 hyperintense due to globoid cell accumulation), along with posterior white matter predominance—distinguishing it from most other leukodystrophies. Corticospinal tract involvement is prominent. The combination of thalamic and dentate nucleus signal abnormality with posterior white matter changes should suggest Krabbe disease."
  },
  {
    "id": 137,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "On MRI, Alzheimer disease shows disproportionate atrophy of which brain structures, reflected on the Scheltens scale?",
    "options": {
      "A": "Hippocampus, entorhinal cortex, and posterior cingulate cortex with parietal lobe atrophy",
      "B": "Frontal lobes and anterior temporal poles with relative posterior cortical preservation",
      "C": "Caudate nuclei and putamen with relative cortical preservation in early stages",
      "D": "Cerebellum and brainstem with sparing of cortical and limbic structures early"
    },
    "answer": "A",
    "explanation": "Alzheimer disease shows early and disproportionate atrophy of the hippocampus, entorhinal cortex, and posterior cingulate cortex, with subsequent parietal and temporal lobe involvement. The Scheltens scale grades hippocampal atrophy (0-4). FDG-PET shows hypometabolism in temporal-parietal-posterior cingulate regions. Amyloid and tau PET are now used for definitive biomarker diagnosis, shifting the diagnostic framework."
  },
  {
    "id": 138,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Frontotemporal dementia (FTD) behavioral variant shows which characteristic pattern of atrophy on MRI?",
    "options": {
      "A": "Asymmetric frontal and anterior temporal lobe atrophy with knife-blade gyri on MRI",
      "B": "Posterior cortical atrophy involving parietal and occipital lobes with frontal sparing",
      "C": "Symmetric hippocampal atrophy with posterior cingulate and parietal lobe involvement",
      "D": "Caudate and putaminal atrophy with frontal white matter signal abnormality pattern"
    },
    "answer": "A",
    "explanation": "Behavioral variant FTD (bvFTD) shows asymmetric frontal and anterior temporal lobe atrophy, often producing the characteristic 'knife-blade' appearance of severely atrophied gyri. The anterior cingulate and orbitofrontal cortex are particularly affected. FDG-PET shows frontal and anterior temporal hypometabolism. This pattern contrasts with AD's posterior predominance, helping differentiate these dementias."
  },
  {
    "id": 139,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Progressive supranuclear palsy (PSP) is associated with which characteristic midbrain finding on MRI?",
    "options": {
      "A": "Midbrain atrophy producing hummingbird sign on sagittal and morning glory sign on axial MRI",
      "B": "Pontine atrophy with hot cross bun sign and cerebellar peduncle T2 hyperintensity",
      "C": "Symmetric putaminal T2 hypointensity with slit-like hyperintense rim in lateral putamen",
      "D": "Substantia nigra T2 signal loss without dopamine transporter SPECT abnormality"
    },
    "answer": "A",
    "explanation": "PSP shows characteristic midbrain atrophy producing the 'hummingbird sign' (midbrain resembles a hummingbird's head on sagittal MRI) and the 'morning glory sign' (concavity of lateral midbrain margins on axial imaging). Midbrain-to-pons area ratio <0.15 cm² and midbrain diameter <14 mm are MRI biomarkers. PSP predominantly affects the midbrain, whereas MSA-C affects the pons and cerebellum (hot cross bun sign)."
  },
  {
    "id": 140,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Multiple system atrophy cerebellar type (MSA-C) is characterized by the hot cross bun sign. What causes this appearance?",
    "options": {
      "A": "Pontine tegmental fiber degeneration with preserved corticospinal tract fibers creating cruciform T2 signal",
      "B": "Cerebellar cortical atrophy with patchy T2 hyperintensity in a symmetric distribution",
      "C": "Inferior olivary hypertrophy causing T2 signal change in dentate-olivary pathways",
      "D": "Midbrain atrophy with selective tegmental involvement sparing cerebral peduncles"
    },
    "answer": "A",
    "explanation": "The hot cross bun sign in MSA-C results from degeneration of the pontocerebellar fibers and tegmental pontine neurons, with relative preservation of the corticospinal tracts (pyramidal fibers). This creates a cruciform pattern of T2 hyperintensity on axial imaging, resembling a hot cross bun. The preserved corticospinal tracts appear as vertical dark bands. MSA-P shows putaminal T2 hypointensity with lateral putaminal T2 hyperintense slitlike rim."
  },
  {
    "id": 141,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "The swallow-tail sign on susceptibility-weighted imaging (SWI) at 3T is used to evaluate which neurodegenerative condition?",
    "options": {
      "A": "Parkinson disease where loss of neuromelanin creates absent swallow-tail sign in substantia nigra",
      "B": "MSA-P where putaminal iron deposition produces abnormal swallow-tail sign pattern",
      "C": "PSP where midbrain iron accumulation creates absent swallow-tail sign in red nucleus",
      "D": "DLB where amygdala iron deposition produces abnormal swallow-tail sign bilaterally"
    },
    "answer": "A",
    "explanation": "The swallow-tail sign on SWI represents the dorsolateral substantia nigra, appearing as a comma-shaped hypointense structure at 3T due to neuromelanin-iron complex. In Parkinson disease and related synucleinopathies, loss of dopaminergic neurons in the substantia nigra pars compacta results in disappearance of this sign ('absent swallow-tail'). Sensitivity is approximately 80-100% and specificity approximately 80-90% for PD versus controls."
  },
  {
    "id": 142,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Creutzfeldt-Jakob disease (CJD) on DWI shows which characteristic pattern of restricted diffusion?",
    "options": {
      "A": "Cortical ribboning and basal ganglia restricted diffusion with progressive involvement over weeks",
      "B": "Symmetric thalamic restricted diffusion only with sparing of cortex and basal ganglia",
      "C": "Posterior fossa restricted diffusion with cerebellar cortex and dentate nucleus involvement",
      "D": "Solitary large cortical infarct pattern mimicking acute ischemic stroke on DWI"
    },
    "answer": "A",
    "explanation": "Sporadic CJD classically shows 'cortical ribboning'—restricted diffusion following the cortical ribbon—and basal ganglia (caudate and putamen) restricted diffusion on DWI. This pattern reflects spongiform vacuolation and neuronal loss. DWI is the most sensitive MRI sequence, positive in >90% of cases. The variant CJD (vCJD) shows the 'pulvinar sign'—symmetric thalamic hyperintensity—particularly the posterior thalamus (pulvinar)."
  },
  {
    "id": 143,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Corticobasal degeneration (CBD) shows which characteristic pattern of asymmetric cortical atrophy on MRI?",
    "options": {
      "A": "Asymmetric perirolandic and parietal atrophy contralateral to the more affected limb",
      "B": "Symmetric frontal lobe atrophy with knife-blade gyri and caudate head atrophy",
      "C": "Posterior cortical atrophy in parieto-occipital regions with frontal lobe sparing",
      "D": "Midbrain and pons atrophy with relative cerebral cortical volume preservation"
    },
    "answer": "A",
    "explanation": "CBD shows highly asymmetric perirolandic (peri-Sylvian) and parietal cortical atrophy, contralateral to the clinically more affected side. This reflects the asymmetric motor cortex and parietal degeneration underlying alien limb phenomenon and apraxia. MRI asymmetry and clinical asymmetry are hallmarks of CBD. FDG-PET shows asymmetric frontoparietal hypometabolism, which can help differentiate CBD from PSP and other parkinsonian syndromes."
  },
  {
    "id": 144,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Dementia with Lewy bodies (DLB) shows relative preservation of which brain structure on MRI compared to Alzheimer disease?",
    "options": {
      "A": "Hippocampus and entorhinal cortex are relatively preserved compared to Alzheimer disease",
      "B": "Frontal lobes are relatively preserved with posterior atrophy predominating on MRI",
      "C": "Brainstem is relatively preserved with predominant cortical and limbic atrophy pattern",
      "D": "Caudate and putamen are relatively preserved with thalamic atrophy predominating"
    },
    "answer": "A",
    "explanation": "DLB characteristically shows relative preservation of hippocampal and medial temporal lobe volume compared to Alzheimer disease, despite similar levels of cognitive impairment. This 'hippocampal sparing' pattern on MRI is a useful distinguishing feature. Instead, DLB shows occipital lobe hypometabolism on FDG-PET—the 'cingulate island sign' (preserved posterior cingulate metabolism) is another characteristic FDG-PET finding in DLB versus AD."
  },
  {
    "id": 145,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Huntington disease on MRI shows atrophy of which structure that correlates with clinical severity?",
    "options": {
      "A": "Caudate nucleus atrophy causing characteristic box-car ventricle appearance on axial MRI",
      "B": "Hippocampal atrophy disproportionate to age with posterior cingulate cortex involvement",
      "C": "Midbrain atrophy with tectal plate flattening and hummingbird sign on sagittal MRI",
      "D": "Putaminal atrophy with lateral putaminal T2 hyperintense rim and iron deposition"
    },
    "answer": "A",
    "explanation": "Huntington disease causes progressive caudate nucleus atrophy, resulting in the characteristic 'box-car' appearance of the lateral ventricles (biconcave ventricular enlargement replacing the normal caudate bulge). The bicaudate ratio (ventricle width at caudate level / brain width) quantifies atrophy. Putaminal atrophy also occurs. Caudate atrophy correlates with motor and cognitive decline and CAG repeat length. MRI changes precede clinical symptoms."
  },
  {
    "id": 146,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "Wernicke encephalopathy on MRI shows symmetric T2/FLAIR hyperintensity in which characteristic locations?",
    "options": {
      "A": "Mammillary bodies, periaqueductal gray, medial thalami, and tectal plate symmetrically",
      "B": "Basal ganglia and putamen bilaterally with relative sparing of thalami and brainstem",
      "C": "Posterior temporal lobes and hippocampi with restricted diffusion on DWI acutely",
      "D": "Cerebellar vermis and dorsal pons with symmetric T2 signal abnormality seen"
    },
    "answer": "A",
    "explanation": "Wernicke encephalopathy (thiamine/B1 deficiency) classically involves the mammillary bodies, periaqueductal gray matter, medial thalami (dorsomedial nuclei), and tectal plate—reflecting the thiamine-dependent metabolism of these high-activity regions. DWI may show restricted diffusion acutely. Enhancement of the mammillary bodies (which have a blood-brain barrier) is characteristic. Prompt thiamine treatment can prevent Korsakoff syndrome (permanent amnesia)."
  },
  {
    "id": 147,
    "domain": "Neurodegenerative and Metabolic Disease",
    "chapter": 16,
    "question": "The pulvinar sign on FLAIR MRI—symmetric thalamic hyperintensity—is most characteristic of which prion disease?",
    "options": {
      "A": "Variant CJD (vCJD) associated with consumption of BSE-contaminated beef products",
      "B": "Sporadic CJD where pulvinar sign is the earliest and most sensitive imaging finding",
      "C": "Familial CJD with PRNP mutation showing ataxia-predominant clinical presentation",
      "D": "Gerstmann-Straussler-Scheinker syndrome with pulvinar sign and cerebellar predominance"
    },
    "answer": "A",
    "explanation": "The pulvinar sign—symmetric T2/FLAIR hyperintensity in the posterior thalamus (pulvinar)—is the hallmark MRI finding of variant CJD (vCJD), linked to bovine spongiform encephalopathy (BSE). The 'hockey stick sign' (pulvinar + dorsomedial thalamic hyperintensity) is also described. In sporadic CJD, cortical ribboning and caudate/putamen DWI restriction are more characteristic, whereas the pulvinar sign is specifically associated with vCJD."
  },
  {
    "id": 148,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Type I lissencephaly is caused by mutation in which gene and shows which MRI finding?",
    "options": {
      "A": "LIS1 gene mutation causing smooth brain surface with absent sulci and figure-of-eight appearance",
      "B": "FLNA gene mutation causing periventricular nodular heterotopia along ventricular walls",
      "C": "TSC1/TSC2 mutation causing cortical tubers with T2 signal abnormality and calcification",
      "D": "COL4A1 mutation causing polymicrogyria with cortical dysplasia in perisylvian distribution"
    },
    "answer": "A",
    "explanation": "Type I (classical) lissencephaly most commonly results from LIS1 (PAFAH1B1) or DCX mutations, causing failure of neuronal migration resulting in a smooth brain surface (agyria) or few broad gyri (pachygyria). MRI shows the characteristic 'figure-of-eight' appearance on axial imaging—a smooth ovoid brain with an abnormally shallow Sylvian fissure. The cortex is thickened (1-2 cm), and a cell-sparse layer may be visible on T1 imaging."
  },
  {
    "id": 149,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Chiari II malformation is almost universally associated with which spinal abnormality?",
    "options": {
      "A": "Myelomeningocele with open neural tube defect causing hindbrain herniation",
      "B": "Syringomyelia without associated spinal cord tethering or open spinal dysraphism",
      "C": "Diastematomyelia with midline bony spur dividing the spinal cord into two hemicords",
      "D": "Dermal sinus tract connecting skin to spinal canal without tethering or herniation"
    },
    "answer": "A",
    "explanation": "Chiari II malformation is virtually always associated with myelomeningocele (open spinal dysraphism). The myelomeningocele causes CSF leakage, reducing posterior fossa pressure and volume during development, leading to herniation of hindbrain structures (cerebellar tonsils, vermis, medulla, fourth ventricle) through the foramen magnum. MRI shows a small posterior fossa, tectal beaking, interdigitation of cerebral gyri, and associated brain abnormalities including callosal dysgenesis."
  },
  {
    "id": 150,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Agenesis of the corpus callosum (ACC) on MRI shows which classic finding related to lateral ventricle morphology?",
    "options": {
      "A": "Parallel lateral ventricles with colpocephaly and absent interhemispheric fissure bridging",
      "B": "Enlarged third ventricle only with preserved lateral ventricle morphology and shape",
      "C": "Severe hydrocephalus with marked enlargement of all four ventricular compartments",
      "D": "Small lateral ventricles due to compensatory white matter hypertrophy bilaterally"
    },
    "answer": "A",
    "explanation": "Agenesis of the corpus callosum causes parallel orientation of the lateral ventricles (normally they converge medially), colpocephaly (disproportionate posterior horn enlargement), elevated and widened third ventricle (which rises between the ventricles), absent cingulate gyrus with radial sulcal pattern, and Probst bundles (aberrant callosal fibers running parallel to interhemispheric fissure). Interhemispheric lipoma or cyst may be associated."
  },
  {
    "id": 151,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Classic Dandy-Walker malformation is characterized by which triad of posterior fossa findings?",
    "options": {
      "A": "Cystic enlargement of fourth ventricle, hypoplastic vermis, and enlarged posterior fossa",
      "B": "Cerebellar tonsillar herniation, small posterior fossa, and fourth ventricle compression",
      "C": "Mega cisterna magna, normal vermis, and normal fourth ventricle without cyst",
      "D": "Blake pouch cyst, normal vermis, and obstructive hydrocephalus from outflow obstruction"
    },
    "answer": "A",
    "explanation": "Classic Dandy-Walker malformation consists of: (1) cystic dilation of the fourth ventricle communicating with the posterior fossa cyst, (2) hypoplasia/agenesis of the cerebellar vermis (rotated superiorly), and (3) enlarged posterior fossa with high tentorium. This triad distinguishes it from mega cisterna magna (normal vermis, normal fourth ventricle) and Blake's pouch cyst (normal vermis, choroid present). Hydrocephalus develops in >70% of cases."
  },
  {
    "id": 152,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Tuberous sclerosis complex (TSC) demonstrates which three characteristic MRI findings?",
    "options": {
      "A": "Cortical tubers, subependymal nodules, and subependymal giant cell astrocytomas near foramen of Monro",
      "B": "Periventricular nodular heterotopia, lissencephaly, and callosal agenesis on brain MRI",
      "C": "Cerebellar dysplasia, brainstem hamartomas, and spinal cord syrinx formation",
      "D": "Polymicrogyria, schizencephaly, and focal cortical dysplasia in perisylvian regions"
    },
    "answer": "A",
    "explanation": "TSC (TSC1/TSC2 mutations) shows: (1) cortical/subcortical tubers—T2-hyperintense foci of dysplastic neurons; (2) subependymal nodules—calcified T1-hyperintense nodules along ventricular walls; (3) subependymal giant cell astrocytomas (SEGA)—enlarging enhancing tumors near the foramen of Monro that can cause obstructive hydrocephalus. SEGAs >1 cm or growing require treatment with mTOR inhibitors (everolimus) or surgery."
  },
  {
    "id": 153,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Chiari I malformation is diagnosed when cerebellar tonsils extend below the foramen magnum by what measurement?",
    "options": {
      "A": "Greater than 5 mm below the foramen magnum on sagittal MRI in adults",
      "B": "Greater than 2 mm below the foramen magnum in children and adolescents only",
      "C": "Greater than 10 mm below the foramen magnum regardless of tonsillar shape",
      "D": "Any tonsillar ectopia regardless of extent if symptoms are present on examination"
    },
    "answer": "A",
    "explanation": "Chiari I is defined as cerebellar tonsillar ectopia >5 mm below the foramen magnum (McRae line) on sagittal MRI in adults. In children <15 years, >6 mm is considered more specific due to normal developmental variation. Tonsillar morphology (pointed/'peg-like' vs rounded) also matters. Associated syringohydromyelia (syrinx) occurs in 20-30% and is an important indicator of CSF obstruction that may warrant surgical decompression."
  },
  {
    "id": 154,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Holoprosencephaly in its most severe (alobar) form shows which brain MRI finding?",
    "options": {
      "A": "Single monoventricle, fused thalami, absent olfactory bulbs, and absent interhemispheric fissure",
      "B": "Absent corpus callosum with parallel ventricles and elevated third ventricle position",
      "C": "Absent septum pellucidum with small fused frontal horns and fornical abnormality",
      "D": "Posterior fossa cyst with absent cerebellar vermis and enlarged posterior fossa cavity"
    },
    "answer": "A",
    "explanation": "Alobar holoprosencephaly—the most severe form—results from complete failure of prosencephalic cleavage, producing a single monoventricle (horseshoe-shaped), fused thalami and basal ganglia, absent interhemispheric fissure, falx, corpus callosum, and olfactory structures. It is associated with midline facial anomalies (cyclopia to hypotelorism). Semilobar and lobar forms represent partial cleavage failures with progressively less severe malformation."
  },
  {
    "id": 155,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 17,
    "question": "Rhombencephalosynapsis is characterized by which cerebellar finding on MRI?",
    "options": {
      "A": "Absent cerebellar vermis with fusion of cerebellar hemispheres across the midline",
      "B": "Hypoplastic vermis with enlarged posterior fossa and high tentorium position",
      "C": "Cystic dilation of fourth ventricle with superiorly rotated vermis remnant",
      "D": "Unilateral cerebellar hemisphere hypoplasia with contralateral hemisphere hypertrophy"
    },
    "answer": "A",
    "explanation": "Rhombencephalosynapsis is a rare hindbrain malformation characterized by agenesis/hypoplasia of the cerebellar vermis with fusion of the cerebellar hemispheres across the midline, continuous transverse folia, and fused dentate nuclei. The fourth ventricle has a characteristic keyhole or diamond shape. Associated hydrocephalus and supratentorial anomalies (callosal dysgenesis, absent septum pellucidum) are common. It is associated with VACTERL-H spectrum."
  },
  {
    "id": 156,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "Normal pressure hydrocephalus (NPH) is clinically diagnosed by which classic triad of symptoms?",
    "options": {
      "A": "Gait ataxia, urinary incontinence, and cognitive impairment (Hakim-Adams triad)",
      "B": "Headache, papilledema, and diplopia from sixth nerve palsy with elevated pressure",
      "C": "Nausea, vomiting, and altered consciousness with acute ventricular enlargement",
      "D": "Memory loss, behavioral change, and seizures with asymmetric ventricular dilatation"
    },
    "answer": "A",
    "explanation": "Normal pressure hydrocephalus (NPH) presents with the Hakim-Adams triad: gait ataxia (most common and earliest), urinary incontinence, and dementia/cognitive impairment. Despite ventricular enlargement, lumbar puncture shows normal or borderline opening pressure (70-245 mmH2O). MRI shows ventriculomegaly disproportionate to sulcal atrophy (Evans index >0.3), tight high-convexity sulci, and an enlarged Sylvian fissure—the 'DESH' pattern."
  },
  {
    "id": 157,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "The DESH pattern on MRI supports the diagnosis of idiopathic NPH. What does DESH stand for?",
    "options": {
      "A": "Disproportionately Enlarged Subarachnoid Space Hydrocephalus with tight high-convexity sulci",
      "B": "Diffuse Enlargement of Subarachnoid Hemispheric spaces with normal ventricular size",
      "C": "Delayed Enhancement of Subarachnoid Hemispherical sulci on contrast MRI imaging",
      "D": "Decreased Enhancement of Sulcal Hydrocephalus indicating impaired CSF circulation"
    },
    "answer": "A",
    "explanation": "DESH (Disproportionately Enlarged Subarachnoid Space Hydrocephalus) describes the NPH pattern of enlarged Sylvian fissures and basal cisterns with tight (compressed) high-convexity and medial sulci. This reflects impaired CSF flow from convexity to arachnoid granulations. Phase-contrast MRI can quantify aqueductal CSF flow, and high-volume LP tap test with gait improvement predicts shunt response. Evans index (frontal horn width/inner skull width) >0.3 supports diagnosis."
  },
  {
    "id": 158,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "A colloid cyst is located in which specific intracranial location and can cause what life-threatening complication?",
    "options": {
      "A": "Anterior third ventricle at foramen of Monro causing acute obstructive hydrocephalus",
      "B": "Fourth ventricle causing Dandy-Walker variant and chronic hydrocephalus development",
      "C": "Suprasellar region compressing the optic chiasm and pituitary stalk structures",
      "D": "Pineal region causing Parinaud syndrome from tectal compression and obstructive hydrocephalus"
    },
    "answer": "A",
    "explanation": "Colloid cysts arise from the anterior roof of the third ventricle at/near the foramen of Monro. They contain viscous mucinous material that appears hyperdense on CT in ~70% of cases and variable on MRI. They can cause intermittent acute obstructive hydrocephalus (ball-valve mechanism) with sudden death from acute ICP elevation. Symptomatic cysts or those >1.5 cm are typically treated with endoscopic or microsurgical excision."
  },
  {
    "id": 159,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "Arachnoid cysts are extra-axial CSF collections that follow CSF signal on all sequences. Which location is most common?",
    "options": {
      "A": "Middle cranial fossa (temporal pole) accounting for approximately 50% of arachnoid cysts",
      "B": "Posterior fossa (retrocerebellar) region accounting for the majority of all cysts",
      "C": "Suprasellar cistern causing visual symptoms and endocrine dysfunction in children",
      "D": "Interhemispheric fissure associated with corpus callosum agenesis in newborns"
    },
    "answer": "A",
    "explanation": "Middle cranial fossa arachnoid cysts (temporal lobe) are the most common location (~50%), followed by posterior fossa (~10%), suprasellar (~10%), and convexity locations. They follow CSF on all sequences (T1 hypointense, T2 hyperintense, FLAIR suppressed, no DWI restriction)—distinguishing them from epidermoid cysts (which restrict on DWI and do not suppress on FLAIR). Most are incidental; large ones causing mass effect or hemorrhage may require intervention."
  },
  {
    "id": 160,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "Which MRI finding distinguishes an arachnoid cyst from an epidermoid cyst?",
    "options": {
      "A": "Epidermoid cysts restrict on DWI and do not suppress on FLAIR unlike arachnoid cysts",
      "B": "Arachnoid cysts enhance after gadolinium while epidermoid cysts show no enhancement",
      "C": "Epidermoid cysts are T1 hyperintense while arachnoid cysts are T1 hypointense on MRI",
      "D": "Arachnoid cysts show heterogeneous signal while epidermoids have uniform CSF signal"
    },
    "answer": "A",
    "explanation": "Epidermoid cysts (derived from ectoderm, containing keratin/cholesterol) restrict on DWI (bright DWI, low ADC) due to their semi-solid proteinaceous contents, and do not suppress on FLAIR—both features distinguishing them from arachnoid cysts (which suppress on FLAIR and show no DWI restriction). Epidermoids have a characteristic cauliflower/frond-like morphology, insinuating between structures rather than displacing them, and typically occur in the CPA cistern."
  },
  {
    "id": 161,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "Obstructive hydrocephalus secondary to aqueductal stenosis shows which pattern of ventricular enlargement?",
    "options": {
      "A": "Enlarged lateral and third ventricles with normal fourth ventricle below the obstruction",
      "B": "Enlarged all four ventricles equally with normal sulcal pattern indicating communicating type",
      "C": "Enlarged fourth ventricle only with normal lateral and third ventricles and sulcal pattern",
      "D": "Enlarged temporal horns only with normal frontal and occipital horns on imaging"
    },
    "answer": "A",
    "explanation": "Aqueductal stenosis causes obstructive hydrocephalus with dilatation of the lateral ventricles and third ventricle, while the fourth ventricle remains normal or small (downstream of the obstruction). This pattern—supratentorial ventriculomegaly with normal fourth ventricle—is diagnostic of aqueductal stenosis. Causes include congenital stenosis, gliosis (post-infectious/hemorrhagic), tectal plate gliomas, or pineal region tumors. MRI sagittal CINE phase-contrast shows absent aqueductal flow."
  },
  {
    "id": 162,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "A Rathke cleft cyst located in the pituitary gland shows which typical signal characteristics on MRI?",
    "options": {
      "A": "Variable T1 and T2 signal depending on protein content, with T1 hyperintense intracystic nodule",
      "B": "Uniformly T1 hypointense and T2 hyperintense with smooth walls and no enhancement",
      "C": "Marked T1 hyperintensity throughout consistent with lipid content and fat suppression",
      "D": "T1 hypointense and T2 hypointense with blooming on gradient echo suggesting blood"
    },
    "answer": "A",
    "explanation": "Rathke cleft cysts show variable signal depending on mucoid protein content: they can be T1 hypo/iso/hyperintense and T2 variable. The pathognomonic feature is an intracystic nodule—a T1 hyperintense, T2 hypointense floating nodule within the cyst—present in ~70% and representing inspissated mucoid material. No enhancement of the cyst wall or nodule is expected. Location is typically midline between anterior and posterior pituitary lobes."
  },
  {
    "id": 163,
    "domain": "Congenital and Developmental Anomalies",
    "chapter": 18,
    "question": "Choroid plexus papilloma most commonly occurs in which ventricle based on patient age?",
    "options": {
      "A": "Lateral ventricle trigone in children and fourth ventricle in adults predominantly",
      "B": "Third ventricle in all age groups with rare involvement of lateral ventricles",
      "C": "Fourth ventricle in children and lateral ventricles in adults and elderly patients",
      "D": "Cerebellopontine angle in all ages due to choroid plexus of foramen of Luschka"
    },
    "answer": "A",
    "explanation": "Choroid plexus papillomas (CPP) show an age-related location preference: in children, they occur in the lateral ventricle trigone (atrium), where the choroid plexus is most prominent; in adults, they predominantly occur in the fourth ventricle. CPPs are cauliflower-like intensely enhancing masses that overproduce CSF, causing hydrocephalus. Choroid plexus carcinoma (malignant variant) shows brain invasion and heterogeneous signal."
  },
  {
    "id": 164,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "The orbit is divided by the orbital septum into which two spaces relevant to clinical management?",
    "options": {
      "A": "Preseptal (periorbital) and postseptal (orbital) spaces, with postseptal infections requiring IV antibiotics",
      "B": "Extraconal and intraconal spaces separated by the common tendinous ring of Zinn",
      "C": "Superior and inferior orbital compartments separated by the medial rectus muscle plane",
      "D": "Anterior and posterior orbital chambers divided by the lens and ciliary body structures"
    },
    "answer": "A",
    "explanation": "The orbital septum divides the orbit into preseptal (anterior/periorbital) and postseptal (posterior/orbital) compartments, critical for clinical management of orbital cellulitis. Preseptal infections are typically treated with oral antibiotics; postseptal (orbital) infections require IV antibiotics and often surgical drainage due to risk of cavernous sinus thrombosis, vision loss, and intracranial extension. CT readily identifies the location relative to the septum."
  },
  {
    "id": 165,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Orbital pseudotumor (idiopathic orbital inflammatory disease) most commonly involves which orbital structure?",
    "options": {
      "A": "Extraocular muscles and tendon insertions with enhancement and infiltration on MRI",
      "B": "Optic nerve sheath complex causing vision loss with perioptic enhancement pattern",
      "C": "Lacrimal gland exclusively with painless enlargement and T2 hypointensity on MRI",
      "D": "Orbital fat with diffuse infiltration and stranding without discrete mass formation"
    },
    "answer": "A",
    "explanation": "Idiopathic orbital inflammatory disease (pseudotumor) most commonly presents as myositis involving the extraocular muscles including their tendon insertions (distinguishing it from thyroid orbitopathy, which spares tendons). It is painful (unlike most orbital tumors), responds to steroids, and may involve any orbital structure. MRI shows thickened, enhancing muscles with tendon involvement. T2 hypointensity (sclerosing subtype) predicts poor steroid response and suggests IgG4 disease."
  },
  {
    "id": 166,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Graves orbitopathy (thyroid eye disease) on CT/MRI shows enlargement of which extraocular muscles, typically sparing the tendons?",
    "options": {
      "A": "Inferior rectus, medial rectus, superior rectus, and lateral rectus with tendon sparing",
      "B": "Lateral rectus preferentially with exophthalmos and tendon insertion involvement",
      "C": "All extraocular muscles equally with involvement of tendinous insertions on imaging",
      "D": "Superior oblique and inferior oblique muscles with relative rectus muscle sparing"
    },
    "answer": "A",
    "explanation": "Thyroid orbitopathy (Graves disease) classically causes fusiform enlargement of the extraocular muscle bellies with sparing of the tendon insertions—the most important distinguishing feature from orbital pseudotumor (which involves tendons). The mnemonic 'I M SLow' (inferior, medial, superior, lateral) reflects frequency of involvement. Bilateral involvement, proptosis, and clinical context (hyperthyroidism) support the diagnosis. Apical crowding on CT indicates optic nerve compression requiring treatment."
  },
  {
    "id": 167,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Optic nerve glioma (pilocytic astrocytoma) in children is strongly associated with which neurocutaneous syndrome?",
    "options": {
      "A": "Neurofibromatosis type 1 (NF1) with 15-20% of NF1 patients developing optic pathway glioma",
      "B": "Neurofibromatosis type 2 (NF2) with bilateral optic nerve involvement and acoustic neuromas",
      "C": "Tuberous sclerosis complex with optic nerve glioma as one of the major diagnostic criteria",
      "D": "Von Hippel-Lindau disease with retinal and optic nerve hemangioblastomas in childhood"
    },
    "answer": "A",
    "explanation": "Optic nerve gliomas (pilocytic astrocytomas) are strongly associated with NF1—15-20% of NF1 patients develop optic pathway gliomas, and ~50% of children with optic gliomas have NF1. They appear as fusiform thickening of the optic nerve or chiasm with T2 hyperintensity and variable enhancement. NF1-associated gliomas tend to be indolent; non-NF1 gliomas are more aggressive. Treatment is based on vision loss, size, and growth."
  },
  {
    "id": 168,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Retinoblastoma on MRI and CT characteristically shows which imaging finding that helps confirm the diagnosis?",
    "options": {
      "A": "Calcification within an intraocular mass in a child under 5 years old on CT imaging",
      "B": "T2 hyperintense intraocular mass with vitreous seeding on MRI without calcification",
      "C": "Bilateral optic nerve enlargement with meningeal enhancement extending posteriorly",
      "D": "Uveal melanoma-like T1 hyperintensity with choroidal detachment on MRI imaging"
    },
    "answer": "A",
    "explanation": "Retinoblastoma is the most common intraocular malignancy in children, and calcification within an intraocular mass in a child <5 years is the hallmark CT finding, present in ~95% of cases. MRI shows T2 hypointensity (due to high cellularity), variable enhancement, and is superior for detecting extraocular extension, optic nerve involvement, and pineal 'trilateral' retinoblastoma. CT is preferred initially due to calcium sensitivity; MRI completes staging."
  },
  {
    "id": 169,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "A cavernous sinus lesion causing proptosis, chemosis, and pulsatile tinnitus most likely represents which vascular abnormality?",
    "options": {
      "A": "Carotid-cavernous fistula with arterialized venous drainage and dilated superior ophthalmic vein",
      "B": "Cavernous sinus thrombosis with filling defect and inflammatory enhancement of cavernous sinus",
      "C": "Cavernous sinus meningioma with smooth expansion and bony hyperostosis of cavernous sinus",
      "D": "Schwannoma of cranial nerve VI within cavernous sinus causing mass effect and proptosis"
    },
    "answer": "A",
    "explanation": "Carotid-cavernous fistula (CCF) causes arterialized flow into the cavernous sinus, resulting in elevated orbital venous pressure with proptosis, chemosis, pulsatile exophthalmos, and bruits. MRI/MRA shows dilated superior ophthalmic vein (key finding), enlarged cavernous sinus, and proptosis. Direct CCFs (high-flow, usually traumatic) cause more dramatic symptoms than indirect dural fistulas. CTA or DSA confirms and characterizes for endovascular treatment planning."
  },
  {
    "id": 170,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Optic neuritis in multiple sclerosis on MRI shows which characteristic finding on orbital MRI?",
    "options": {
      "A": "Optic nerve T2 hyperintensity and enhancement of the optic nerve without sheath thickening",
      "B": "Perioptic enhancement with optic nerve sheath thickening but normal optic nerve signal",
      "C": "Optic nerve atrophy without acute signal change in early demyelinating disease episode",
      "D": "Bilateral simultaneous optic nerve enhancement with disc swelling on fundoscopy"
    },
    "answer": "A",
    "explanation": "MS-associated optic neuritis shows intrinsic optic nerve T2 hyperintensity (within the nerve, not the sheath) and gadolinium enhancement of the nerve itself, typically in the retrobulbar segment. This contrasts with NMOSD optic neuritis (which tends to involve the longer posterior/chiasmatic segment bilaterally) and orbital pseudotumor/perioptic neuritis (which shows sheath enhancement). Short-fat-suppressed T2 and post-contrast fat-sat T1 are optimal sequences."
  },
  {
    "id": 171,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Dermoid cysts of the orbit are distinguished from epidermoid cysts on MRI by which feature?",
    "options": {
      "A": "Fat content on T1 imaging with fat suppression confirming dermoid versus epidermoid",
      "B": "Restricted diffusion on DWI distinguishing dermoids from epidermoids in orbital location",
      "C": "Enhancement of the cyst wall distinguishing dermoids from non-enhancing epidermoids",
      "D": "Location at the lateral orbital rim distinguishing dermoid from medially located epidermoid"
    },
    "answer": "A",
    "explanation": "Orbital dermoid cysts contain sebaceous material and hair follicle products, giving them fat signal on T1 MRI (T1 hyperintense) that suppresses on fat-saturation sequences. Epidermoid cysts lack fat but contain keratin, showing DWI restriction (bright DWI/dark ADC). Both can show T1 hyperintensity, but fat suppression differentiates them. Orbital dermoids characteristically occur near sutures (zygomaticofrontal suture) causing bony remodeling and are usually in the superolateral orbit."
  },
  {
    "id": 172,
    "domain": "Head and Neck Imaging",
    "chapter": 19,
    "question": "Uveal melanoma on MRI characteristically appears as which signal pattern on T1 and T2 sequences?",
    "options": {
      "A": "T1 hyperintense and T2 hypointense due to melanin and paramagnetic effects",
      "B": "T1 hypointense and T2 hyperintense following fluid signal characteristics",
      "C": "T1 isointense and T2 hyperintense with homogeneous gadolinium enhancement",
      "D": "T1 and T2 hypointense due to calcification and dense cellularity of tumor"
    },
    "answer": "A",
    "explanation": "Uveal melanoma characteristically shows T1 hyperintensity and T2 hypointensity on MRI, attributed to paramagnetic properties of melanin (free radicals) and protein binding. This signal pattern, combined with its lenticular (lens-shaped) or mushroom configuration with choroidal detachment, is nearly pathognomonic. Amelanotic melanomas may lack this signal. Enhancement after gadolinium is typical. MRI is superior to ultrasound for extraocular extension and optic nerve involvement."
  },
  {
    "id": 173,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "The Knosp grading system classifies pituitary adenoma invasion of the cavernous sinus based on which landmark?",
    "options": {
      "A": "Relationship of tumor to the intracavernous internal carotid artery and its medial/lateral tangents",
      "B": "Tumor volume and suprasellar extension relative to the diaphragma sellae aperture",
      "C": "Invasion of the cavernous sinus dural wall with enhancement on post-contrast imaging",
      "D": "Distance from tumor to cranial nerves III and VI within the cavernous sinus lumen"
    },
    "answer": "A",
    "explanation": "The Knosp grading system (0-4) classifies pituitary adenoma cavernous sinus invasion based on the tumor's relationship to the intracavernous ICA and its tangent lines: Grade 0 = medial to medial tangent; Grade 1 = crossing medial tangent; Grade 2 = crossing intercarotid line; Grade 3 = crossing lateral tangent; Grade 4 = total cavernous sinus occlusion. Grades 3-4 have >90% probability of true invasion and significantly impact surgical resectability."
  },
  {
    "id": 174,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "Craniopharyngioma has two histologic subtypes with distinct imaging features. Which subtype is more common in children?",
    "options": {
      "A": "Adamantinomatous subtype with calcification, cyst formation, and mixed signal appearing adamantinomatous",
      "B": "Papillary subtype with solid enhancing mass and no calcification in adult patients",
      "C": "Both subtypes occur equally in children and adults without clear age predilection",
      "D": "Papillary subtype with motor oil content showing T1 hyperintensity in pediatric patients"
    },
    "answer": "A",
    "explanation": "Adamantinomatous craniopharyngioma is the childhood type (peak age 5-15 years), showing the classic triad of calcification (90%), cysts (often with T1-hyperintense 'machine oil' content), and enhancing solid components. Papillary craniopharyngioma (BRAF V600E mutation) occurs almost exclusively in adults, appears as a solid, non-calcified, suprasellar/third ventricular mass with homogeneous enhancement. This distinction is important because papillary craniopharyngiomas may respond to BRAF inhibitors."
  },
  {
    "id": 175,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "Pituitary apoplexy is defined as hemorrhage or infarction of a pituitary adenoma. Which MRI finding is characteristic in the acute setting?",
    "options": {
      "A": "T1 hyperintensity within a sellar mass due to methemoglobin from hemorrhagic infarction",
      "B": "Ring-enhancing sellar mass with surrounding edema indicating abscess formation",
      "C": "Diffuse pituitary enlargement with homogeneous enhancement and normal stalk position",
      "D": "Suprasellar extension of fluid-fluid level with CSF signal inferiorly and blood superiorly"
    },
    "answer": "A",
    "explanation": "Pituitary apoplexy is characterized by T1 hyperintensity within the pituitary mass due to methemoglobin from hemorrhagic infarction of an adenoma. The sellar mass enlarges acutely, potentially compressing optic chiasm (bitemporal hemianopia) and cranial nerves III-VI in the cavernous sinus. This is a surgical emergency. MRI also shows loss of posterior pituitary bright spot, and CT may show hyperdense hemorrhage. Urgent corticosteroid administration is required due to adrenal crisis risk."
  },
  {
    "id": 176,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "Lymphocytic hypophysitis most commonly affects which demographic group and shows which MRI characteristic?",
    "options": {
      "A": "Peripartum women with diffuse symmetric pituitary enlargement and loss of posterior bright spot",
      "B": "Elderly men with asymmetric sellar mass and cavernous sinus invasion on imaging",
      "C": "Children with diabetes insipidus and thickened pituitary stalk without sellar enlargement",
      "D": "Immunotherapy patients with pituitary heterogeneity and enlargement from checkpoint inhibitor"
    },
    "answer": "A",
    "explanation": "Lymphocytic hypophysitis classically occurs in peripartum women (third trimester or postpartum), presenting with anterior pituitary dysfunction, headache, and diabetes insipidus. MRI shows diffuse, symmetric pituitary enlargement with homogeneous enhancement, thickened stalk, and loss of the normal posterior pituitary T1 bright spot (neurohypophysitis). The uniform, symmetric enlargement (vs. adenoma's focal asymmetric mass) and clinical context aid diagnosis. It can also occur with checkpoint inhibitor immunotherapy."
  },
  {
    "id": 177,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "A sellar/suprasellar mass that is T1 hyperintense without gadolinium enhancement in a child suggests which diagnosis?",
    "options": {
      "A": "Rathke cleft cyst with high-protein or mucoid content causing T1 shortening without enhancement",
      "B": "Dermoid cyst with fat content causing T1 hyperintensity suppressed with fat saturation",
      "C": "Craniopharyngioma with machine oil content and peripheral calcification on CT imaging",
      "D": "Pituitary microadenoma with focal T1 hyperintensity from subacute hemorrhage intralesionally"
    },
    "answer": "A",
    "explanation": "A T1-hyperintense non-enhancing sellar/suprasellar lesion most commonly represents a Rathke cleft cyst with high protein or mucoid content causing T1 shortening, or a lipoma (fat-signal). In children, the differential includes Rathke cleft cyst, craniopharyngioma cyst, and dermoid. The absence of enhancement distinguishes Rathke cleft cyst from craniopharyngioma (which enhances) and from pituitary adenoma. The characteristic intracystic nodule (T1 bright, T2 dark) is pathognomonic for RCC."
  },
  {
    "id": 178,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "Cavernous sinus meningioma on MRI shows which characteristic feature distinguishing it from pituitary macroadenoma?",
    "options": {
      "A": "Dural tail enhancement, bony hyperostosis, and narrowing of the cavernous ICA lumen",
      "B": "Extension through the diaphragma sellae into the suprasellar cistern with figure-of-eight shape",
      "C": "Loss of posterior pituitary bright spot with stalk deviation away from the lesion",
      "D": "T2 hypointensity relative to cortex with marked diffusion restriction on DWI imaging"
    },
    "answer": "A",
    "explanation": "Cavernous sinus meningiomas show dural tail (linear enhancement along adjacent dura), bony hyperostosis of the adjacent middle cranial fossa floor, and characteristically narrow/encircle the cavernous ICA without occluding it (meningiomas encase vessels; adenomas displace them). T2 hypointensity relative to gray matter is characteristic. In contrast, macroadenomas typically show a 'figure-of-eight' shape crossing the diaphragma sellae, T2 intermediate signal, and no dural tail."
  },
  {
    "id": 179,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "Diabetes insipidus on MRI is indicated by absence of which normal finding on T1 imaging?",
    "options": {
      "A": "Posterior pituitary T1 bright spot representing neurohypophyseal vasopressin storage",
      "B": "Anterior pituitary enhancement on post-contrast T1 suggesting normal gland perfusion",
      "C": "Infundibulum/stalk enhancement on post-contrast indicating intact blood-brain barrier",
      "D": "Suprasellar cistern hypointensity on T1 indicating normal CSF without abnormal enhancement"
    },
    "answer": "A",
    "explanation": "The posterior pituitary normally appears T1 hyperintense—the 'posterior pituitary bright spot'—due to phospholipid vesicles containing vasopressin (ADH). Loss of this bright spot correlates with diabetes insipidus from neurohypophyseal dysfunction, whether from infiltrative diseases (LCH, sarcoidosis, germinoma), hypophysitis, or hypothalamic lesions. Ectopic posterior pituitary bright spot (located along the stalk rather than in the dorsum sellae) also indicates neurohypophyseal dysfunction."
  },
  {
    "id": 180,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "Pituitary microadenoma versus normal pituitary on dynamic gadolinium MRI shows which enhancement pattern?",
    "options": {
      "A": "Microadenoma enhances later than normal pituitary gland and appears as hypointense focus",
      "B": "Microadenoma enhances earlier than normal pituitary gland appearing as a hyperintense focus",
      "C": "Microadenoma shows no enhancement in the dynamic phase unlike normal pituitary tissue",
      "D": "Normal pituitary and microadenoma enhance identically making dynamic imaging unreliable"
    },
    "answer": "A",
    "explanation": "On dynamic gadolinium MRI (rapid sequential post-contrast imaging), the normal anterior pituitary enhances rapidly in the early arterial phase, while pituitary microadenomas enhance later, appearing as relatively hypointense foci within the brightly enhancing normal gland in early post-contrast images. On delayed images, they may become isointense or show relative hyperenhancement. Dynamic MRI improves detection of microadenomas not visible on standard post-contrast sequences, particularly in Cushing disease."
  },
  {
    "id": 181,
    "domain": "Head and Neck Imaging",
    "chapter": 20,
    "question": "A suprasellar mass in a young adult with diabetes insipidus and absence of posterior pituitary bright spot is most likely which diagnosis?",
    "options": {
      "A": "Germinoma with uniform enhancement in neurohypophyseal region causing diabetes insipidus",
      "B": "Craniopharyngioma with calcification and cysts causing compression of pituitary stalk",
      "C": "Pituitary macroadenoma with suprasellar extension compressing the hypothalamus",
      "D": "Langerhans cell histiocytosis with stalk thickening and systemic manifestations in adults"
    },
    "answer": "A",
    "explanation": "CNS germinoma (most common intracranial GCT) has two main locations: pineal region and neurohypophyseal axis (suprasellar). Neurohypophyseal germinomas present with diabetes insipidus (often years before diagnosis), loss of posterior pituitary bright spot, and a uniformly enhancing thickened stalk or suprasellar mass. Serum/CSF beta-HCG and AFP help characterize. Germinomas are exquisitely radiosensitive. Stalk diameter >3.5 mm in the absence of other etiology warrants biopsy."
  },
  {
    "id": 182,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Acquired cholesteatoma of the middle ear most commonly originates in which location and erodes which bone?",
    "options": {
      "A": "Pars flaccida (Prussak space) with erosion of the scutum and ossicular chain destruction",
      "B": "Pars tensa with posteromedial migration and oval window niche involvement primarily",
      "C": "Round window niche with posterior mesotympanum involvement and stapes destruction",
      "D": "Eustachian tube orifice with anterior middle ear involvement and cochlear erosion"
    },
    "answer": "A",
    "explanation": "Acquired cholesteatoma arises from epithelial ingrowth through a retraction pocket, most commonly in the pars flaccida (Shrapnell membrane) of the tympanic membrane into Prussak space (lateral epitympanum). The first structure eroded is typically the scutum (lateral epitympanic wall), followed by the ossicular chain (long process of incus most commonly). CT shows a soft tissue mass with bony erosion; non-echo-planar DWI (HASTE DWI) demonstrates restricted diffusion in recurrent cholesteatoma."
  },
  {
    "id": 183,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "CT temporal bone in otosclerosis shows which characteristic appearance around the cochlea?",
    "options": {
      "A": "Halo of lucency around the cochlear capsule (fenestral and retrofenestral otosclerosis pattern)",
      "B": "Dense sclerotic ring around cochlea with no lucency indicating severe fibro-osseous dysplasia",
      "C": "Erosion of the cochlear promontory with abnormal soft tissue in the round window niche",
      "D": "Calcification of the stapediovestibular joint with obliteration of the oval window niche"
    },
    "answer": "A",
    "explanation": "Otosclerosis on CT shows a halo of decreased density (lucency) around the cochlear capsule—the 'double ring' or 'halo' sign of retrofenestral/cochlear otosclerosis. The most common and earliest site is the fissula ante fenestram (anterior to oval window), causing conductive hearing loss from stapes fixation. Cochlear otosclerosis (retrofenestral) causes sensorineural hearing loss. The cochlear capsule is normally the densest bone in the body; any lucency is abnormal."
  },
  {
    "id": 184,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Glomus tympanicum tumors on CT appear as which type of mass within the middle ear?",
    "options": {
      "A": "Soft tissue mass on the cochlear promontory without bone erosion on non-contrast CT",
      "B": "Erosive lesion centered on the jugular foramen with moth-eaten bone destruction",
      "C": "Hyperdense vascular mass filling the entire middle ear with ossicular destruction",
      "D": "Air-containing mass in the middle ear cleft with peripheral calcification pattern"
    },
    "answer": "A",
    "explanation": "Glomus tympanicum is a paraganglioma arising from glomus bodies on the cochlear promontory. CT shows a soft tissue mass on the promontory without bone erosion (distinguishing it from glomus jugulare, which shows aggressive jugular foramen erosion with 'moth-eaten' bone). On MRI, paragangliomas show the classic 'salt-and-pepper' appearance (flow voids within enhancing stroma). Glomus tympanicum causes pulsatile tinnitus and a pulsatile red mass behind the TM on otoscopy."
  },
  {
    "id": 185,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Glomus jugulare tumor is differentiated from schwannoma of cranial nerve IX/X/XI by which CT finding?",
    "options": {
      "A": "Irregular moth-eaten bone destruction of jugular foramen versus smooth expansion from schwannoma",
      "B": "Smooth expansion with sclerotic margins versus aggressive erosion pattern of schwannoma",
      "C": "Calcification within the mass indicating paraganglioma versus non-calcifying schwannoma",
      "D": "Extension into middle ear cavity indicating glomus jugulare unlike jugular foramen schwannoma"
    },
    "answer": "A",
    "explanation": "Glomus jugulare (paraganglioma) destroys the jugular foramen with irregular, 'moth-eaten' or 'permeative' bone destruction due to the aggressive angioinvasive nature of paragangliomas. In contrast, jugular foramen schwannomas (cranial nerves IX, X, XI) expand the foramen smoothly with sclerotic, well-corticated margins. On MRI, both enhance intensely, but the 'salt-and-pepper' pattern of flow voids within the enhancing mass is characteristic of paragangliomas."
  },
  {
    "id": 186,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Which CT finding in a patient with chronic otitis media suggests development of a labyrinthine fistula from cholesteatoma?",
    "options": {
      "A": "Erosion of the lateral semicircular canal wall with soft tissue extending to the membranous labyrinth",
      "B": "Erosion of the cochlear promontory with soft tissue in the round window niche",
      "C": "Dehiscence of the superior semicircular canal wall along the tegmen tympani",
      "D": "Erosion of the posterior wall of the external auditory canal from cholesteatoma extension"
    },
    "answer": "A",
    "explanation": "Labyrinthine fistula from cholesteatoma most commonly affects the lateral (horizontal) semicircular canal, which is most exposed to the middle ear. CT shows erosion or thinning of the bony labyrinthine capsule with soft tissue (cholesteatoma) in contact with the membranous labyrinth. This causes vertigo on Valsalva or pressure changes (positive fistula test). Intraoperative management requires careful surgical technique to avoid perilymph leak and complete sensorineural hearing loss."
  },
  {
    "id": 187,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Superior semicircular canal dehiscence (SSCD) on CT temporal bone is defined as which finding?",
    "options": {
      "A": "Absent bony covering over superior semicircular canal arcade along the tegmen or arcuate eminence",
      "B": "Widening of the superior semicircular canal lumen greater than 1 mm in diameter",
      "C": "Soft tissue filling the superior semicircular canal from middle ear inflammatory disease",
      "D": "Calcification within the superior semicircular canal membranous labyrinth contents"
    },
    "answer": "A",
    "explanation": "SSCD is defined as absence of the normal bony covering over the superior (anterior) semicircular canal, best seen on coronal reformations of high-resolution CT temporal bone (Pöschl projection). It creates a 'third window' phenomenon causing sound-induced or pressure-induced vertigo and nystagmus (Tullio and Hennebert phenomena), pulsatile tinnitus, and low-frequency conductive hearing loss with preserved acoustic reflexes. Diagnosis requires both CT evidence and abnormal cervical VEMP/OVEMP thresholds."
  },
  {
    "id": 188,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Endolymphatic hydrops (Meniere disease) on MRI with gadolinium shows which finding in the inner ear?",
    "options": {
      "A": "Enlarged endolymphatic space with dilated cochlear duct ratio greater than one-third of cochlear width",
      "B": "Enhancement of the perilymph spaces indicating breakdown of blood-labyrinthine barrier",
      "C": "Labyrinthitis obliterans with ossification of the perilymphatic spaces after meningitis",
      "D": "Enlarged endolymphatic sac and duct along the posterior petrous bone on T2 MRI"
    },
    "answer": "A",
    "explanation": "MRI with intratympanic or intravenous gadolinium can directly visualize endolymphatic hydrops in Meniere disease. The endolymph-to-perilymph ratio is assessed: endolymphatic hydrops is defined as cochlear duct area >33% of total cochlear fluid space in the cochlea. Delayed post-gadolinium imaging (3-4 hours after IV gadolinium) shows gadolinium in perilymph but not endolymph; enlarged non-enhancing endolymphatic space confirms hydrops. This has transformed imaging diagnosis of Meniere disease."
  },
  {
    "id": 189,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Vestibular schwannoma (acoustic neuroma) on MRI shows which characteristic enhancement pattern?",
    "options": {
      "A": "Intensely enhancing CPA-IAC mass with widening of internal auditory canal and ice cream cone morphology",
      "B": "Peripheral enhancing ring around a non-enhancing central area suggesting cystic degeneration",
      "C": "Homogeneous moderate enhancement without IAC involvement in purely CPA location",
      "D": "Minimal enhancement compared to meningioma with dural tail sign in CPA region"
    },
    "answer": "A",
    "explanation": "Vestibular schwannomas show intense gadolinium enhancement (high vascularity), a characteristic 'ice cream cone' morphology (rounded CPA component with narrow IAC component), and widening of the internal auditory canal (porus acousticus). T2 sequences show the tumor surrounded by CSF in the IAC. The tumor arises from Schwann cells of the vestibular nerve, not the cochlear nerve. Bilateral schwannomas are diagnostic of NF2."
  },
  {
    "id": 190,
    "domain": "Head and Neck Imaging",
    "chapter": 21,
    "question": "Which CT finding helps distinguish CPA meningioma from vestibular schwannoma?",
    "options": {
      "A": "Broad dural base, bony hyperostosis, and obtuse angle with petrous bone in meningioma",
      "B": "Widening of the internal auditory canal and ice cream cone shape in meningioma",
      "C": "Calcification within the mass with uniform enhancement is specific for meningioma",
      "D": "T1 hyperintensity without contrast suggesting hemorrhage is specific for meningioma"
    },
    "answer": "A",
    "explanation": "CPA meningioma shows: broad dural base attachment, bony hyperostosis of the adjacent petrous bone, obtuse (rather than acute) angle with the petrous surface, no IAC widening, and extension centered on the petrous surface rather than the porus acousticus. Calcification is seen in ~20%. On MRI, meningiomas are T2 isointense to brain (vs. schwannomas which are often T2 hyperintense) and may show dural tail enhancement. The IAC is typically not widened in meningioma."
  },
  {
    "id": 191,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Invasive fungal sinusitis in an immunocompromised patient shows which CT finding indicating extrasinonasal extension?",
    "options": {
      "A": "Erosion of sinus walls with extension into orbit, skull base, or intracranial compartment",
      "B": "Air-fluid levels with soft tissue thickening limited to multiple paranasal sinus cavities",
      "C": "Mucosal thickening with polyp formation and bilateral involvement of all sinus groups",
      "D": "Dense opacification of sinuses with hyperdense fungal balls and no bony involvement"
    },
    "answer": "A",
    "explanation": "Invasive fungal sinusitis (most commonly Aspergillus or Mucor in immunocompromised patients) shows aggressive bony erosion and extrasinonasal extension into the orbit, pterygopalatine fossa, skull base, and intracranial compartment. CT shows hyperdense sinus opacification (due to calcium and iron in fungal elements) with bone destruction. MRI is superior for assessing orbital apex, cavernous sinus, and intracranial involvement. Periantral fat stranding on MRI indicates extrasinus invasion."
  },
  {
    "id": 192,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Allergic fungal sinusitis (AFS) on CT shows which characteristic finding that reflects its pathophysiology?",
    "options": {
      "A": "Hyperdense sinus opacification from inspissated mucin with bony remodeling but no erosion",
      "B": "Bilateral sinus opacification with bone erosion and orbital extension on imaging",
      "C": "Unilateral sinus involvement with aggressive bone destruction and intracranial extension",
      "D": "Air-fluid levels throughout multiple sinuses with mucosal thickening and polyps"
    },
    "answer": "A",
    "explanation": "Allergic fungal sinusitis is a non-invasive hypersensitivity reaction to fungal antigens in atopic patients. CT shows hyperdense sinus contents (CT attenuation >70 HU due to concentrated mucin with calcium, magnesium, iron, manganese from fungal hyphae), expansile sinus opacification causing bony remodeling and thinning without true erosion. MRI shows heterogeneous T1 and dark T2 signal. This contrasts with invasive fungal sinusitis, which shows bone destruction and extrasinonasal extension."
  },
  {
    "id": 193,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Sinonasal inverted papilloma (Schneiderian papilloma) on CT and MRI shows which characteristic finding at the site of origin?",
    "options": {
      "A": "Focal hyperostosis or bony thickening at the attachment site of the inverted papilloma",
      "B": "Bony erosion at the origin of the papilloma indicating malignant transformation",
      "C": "Calcification within the tumor mass indicating benign nature without malignant transformation",
      "D": "Air trapping within the tumor causing a convoluted cerebriform internal pattern on CT"
    },
    "answer": "A",
    "explanation": "Inverted papilloma characteristically shows focal hyperostosis (bony thickening/sclerosis) at the site of attachment, visible on CT. This feature helps identify the surgical root and is associated with higher recurrence rates if not completely resected. MRI shows the characteristic 'convoluted cerebriform' pattern on T2 and contrast-enhanced T1 images (alternating bands of enhancement reflecting the papillary fronds). Areas of disrupted cerebriform pattern or restricted diffusion suggest malignant transformation to SCC."
  },
  {
    "id": 194,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Sinonasal undifferentiated carcinoma (SNUC) on CT shows which imaging characteristic distinguishing it from more differentiated sinonasal carcinomas?",
    "options": {
      "A": "Aggressive bone destruction with large soft tissue mass and frequent orbital and skull base invasion",
      "B": "Expansile mass with smooth bony remodeling and preserved surrounding anatomic boundaries",
      "C": "Small localized tumor confined to a single sinus without extrasinonasal extension",
      "D": "Calcification within the mass and heterogeneous T2 signal indicating diverse tissue components"
    },
    "answer": "A",
    "explanation": "SNUC is a highly aggressive carcinoma presenting with large masses causing extensive bone destruction, orbital invasion, skull base invasion, and intracranial extension at diagnosis. Unlike well-differentiated sinonasal SCC (which may show a more localized or expansile pattern), SNUC is characterized by its large size, rapid growth, and advanced stage at presentation. MRI shows intermediate T2 signal, necrosis, and intense enhancement. Perineural spread along cranial nerves is common, requiring careful nerve tracing."
  },
  {
    "id": 195,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Esthesioneuroblastoma (olfactory neuroblastoma) on MRI shows which characteristic finding related to the tumor-brain interface?",
    "options": {
      "A": "Peripheral cysts at the intracranial margin of the tumor where it contacts the dura or brain",
      "B": "Bony hyperostosis at the cribriform plate from reactive bone formation around the tumor",
      "C": "Dural tail enhancement along the anterior cranial fossa floor similar to meningioma",
      "D": "T1 hyperintensity at the intracranial margin due to cholesterol crystals within tumor"
    },
    "answer": "A",
    "explanation": "Esthesioneuroblastoma (olfactory neuroblastoma) characteristically develops peripheral cysts at the intracranial margin of the tumor, at the interface between the tumor and brain/dura. These 'intracranial marginal cysts' are seen in ~50% of cases and are a relatively specific feature. The tumor arises from olfactory neuroepithelium at the cribriform plate, causing permeative bone destruction. Kadish staging system (A-D) guides treatment; high-grade tumors require combined surgical, radiation, and chemotherapy."
  },
  {
    "id": 196,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Juvenile nasopharyngeal angiofibroma (JNA) characteristically occurs in which demographic and shows which CT angiographic feature?",
    "options": {
      "A": "Adolescent males with highly vascular nasopharyngeal mass fed by internal maxillary artery",
      "B": "Elderly women with avascular nasal mass arising from olfactory neuroepithelium at cribriform",
      "C": "Children of either sex with calcified nasal mass and no significant vascular supply",
      "D": "Middle-aged men with nasopharyngeal mass with perineural spread along cranial nerve V2"
    },
    "answer": "A",
    "explanation": "JNA occurs almost exclusively in adolescent males, arising in the posterior nasal cavity/nasopharynx near the sphenopalatine foramen. It is highly vascular (fed primarily by the internal maxillary artery from external carotid) and shows intense enhancement on CT/MRI. CT shows characteristic widening of the pterygopalatine fossa ('Holman-Miller sign'). Despite benign histology, it can extend into orbit, infratemporal fossa, and intracranial cavity. Biopsy is contraindicated due to hemorrhage risk; preoperative embolization reduces surgical bleeding."
  },
  {
    "id": 197,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Sinonasal squamous cell carcinoma (SCC) most commonly arises in which location and shows which CT characteristic?",
    "options": {
      "A": "Maxillary sinus with bone destruction and soft tissue mass extending into nasal cavity",
      "B": "Ethmoid sinus bilaterally with symmetric bone destruction and nasal septal erosion",
      "C": "Sphenoid sinus with skull base invasion and cavernous sinus involvement primarily",
      "D": "Frontal sinus with superior extension into anterior cranial fossa and dura involvement"
    },
    "answer": "A",
    "explanation": "Sinonasal SCC most commonly arises in the maxillary sinus (~60%), followed by nasal cavity, ethmoid, and other sinuses. CT shows irregular bone destruction (not remodeling) with a soft tissue mass extending into the nasal cavity, orbit, pterygopalatine fossa, or infratemporal fossa. The Ohngren's line (from medial canthus to mandible angle) divides maxillary sinus tumors into better-prognosis anteroinferior (infrastructure) versus worse-prognosis posterosuperior (suprastructure) tumors affecting staging and resectability."
  },
  {
    "id": 198,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Sinonasal lymphoma on MRI has which characteristic signal and enhancement pattern?",
    "options": {
      "A": "Homogeneous T2 intermediate signal, diffusion restriction, and homogeneous enhancement on MRI",
      "B": "Heterogeneous high T2 signal with central necrosis and peripheral rim enhancement pattern",
      "C": "T1 hyperintense mass with minimal enhancement due to hemorrhagic content within tumor",
      "D": "Very low T2 signal with marked blooming on GRE suggesting dense calcification or iron"
    },
    "answer": "A",
    "explanation": "Sinonasal lymphoma (most commonly NK/T-cell lymphoma in Asian populations; DLBCL in Western populations) shows characteristic imaging features of high cellularity: homogeneous intermediate T2 signal (lower than mucosa), restricted diffusion on DWI (low ADC from high nuclear-to-cytoplasmic ratio), and homogeneous enhancement without central necrosis. NK/T-cell lymphoma is strongly associated with EBV, often involves the nasal septum and hard palate, and causes aggressive bone destruction and midline destructive changes."
  },
  {
    "id": 199,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Chronic rhinosinusitis with nasal polyps on MRI shows which T2 signal characteristic that differs from sinonasal neoplasms?",
    "options": {
      "A": "Very high T2 signal in polyps from high water content without diffusion restriction on DWI",
      "B": "Low to intermediate T2 signal from high cellularity similar to malignant sinonasal tumors",
      "C": "T1 hyperintense signal in polyps from hemorrhagic or proteinaceous content within polyps",
      "D": "Heterogeneous signal with focal areas of diffusion restriction suggesting malignant transformation"
    },
    "answer": "A",
    "explanation": "Nasal polyps are edematous proliferations with very high water content, appearing markedly T2 hyperintense (brighter than CSF) with no restricted diffusion on DWI and no significant enhancement. This high T2 signal contrasts with sinonasal neoplasms (intermediate T2 signal) and fungal disease (low T2 signal from ferromagnetic metals). When a sinonasal lesion shows intermediate or low T2 signal, malignancy or fungal disease should be considered rather than simple polyp."
  },
  {
    "id": 200,
    "domain": "Head and Neck Imaging",
    "chapter": 22,
    "question": "Perineural spread of sinonasal malignancy most commonly travels along which cranial nerve and toward which intracranial structure?",
    "options": {
      "A": "Cranial nerve V2 via the infraorbital nerve and foramen rotundum toward cavernous sinus",
      "B": "Cranial nerve VII via the greater superficial petrosal nerve toward the geniculate ganglion",
      "C": "Cranial nerve IX via the jugular foramen toward the posterior fossa and brainstem",
      "D": "Cranial nerve I via the olfactory neuroepithelium toward the olfactory bulb and cortex"
    },
    "answer": "A",
    "explanation": "Sinonasal malignancies (especially SCC and adenoid cystic carcinoma from the maxillary sinus and hard palate) spread perineurally along cranial nerve V2—via the infraorbital nerve through the infraorbital foramen/canal, posteriorly through the pterygopalatine fossa, through foramen rotundum into the cavernous sinus. MRI with fat suppression shows perineural enhancement, nerve enlargement, and obliteration of pterygopalatine fossa fat. Detecting this pathway is critical as it upstages disease and changes treatment planning."
  },
  {
    "id": 201,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "A 58-year-old man with a right neck mass undergoes CT. The node is located posterior to the posterior border of the sternocleidomastoid muscle at the level of the cricoid cartilage. Which nodal level does this represent?",
    "options": {
      "A": "Level VA node in the posterior cervical triangle superior to the spinal accessory nerve",
      "B": "Level VB node in the posterior cervical triangle inferior to the spinal accessory nerve",
      "C": "Level IIB node posterior to the internal jugular vein at the skull base",
      "D": "Level IV node along the lower internal jugular chain at the cricoid level"
    },
    "answer": "B",
    "explanation": "Level VB nodes are located in the posterior cervical triangle inferior to a horizontal plane defined by the lower border of the anterior cricoid arch, posterior to the posterior border of the sternocleidomastoid. Level VA nodes are above this plane. Level IIB nodes are at the skull base posterior to the IJV, and Level IV nodes are anterior to the SCM along the lower jugular chain."
  },
  {
    "id": 202,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "On CT neck with contrast, a level II lymph node measures 1.8 cm with central necrosis and irregular margins in a 45-year-old nonsmoker. Which primary tumor etiology is most strongly associated with this presentation?",
    "options": {
      "A": "EBV-associated nasopharyngeal carcinoma arising from the fossa of Rosenmuller",
      "B": "HPV-positive oropharyngeal squamous cell carcinoma from the palatine or lingual tonsil",
      "C": "Smoking-related laryngeal squamous cell carcinoma from the glottic larynx",
      "D": "Alcohol-related oral cavity squamous cell carcinoma from the floor of mouth"
    },
    "answer": "B",
    "explanation": "HPV-positive oropharyngeal SCC classically presents in younger nonsmokers with cystic-appearing necrotic level II nodes, often with a small or occult primary in the palatine or lingual tonsil. This cystic nodal metastasis pattern is a hallmark of HPV-related disease. EBV-associated nasopharyngeal carcinoma typically presents with level V nodes, while laryngeal and oral cavity cancers are strongly associated with tobacco and alcohol use."
  },
  {
    "id": 203,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "CT demonstrates a right level III lymph node with irregular outer margins, loss of the fat plane adjacent to the carotid artery, and encasement of more than 270 degrees of the vessel circumference. What is the most accurate imaging descriptor for this finding?",
    "options": {
      "A": "Extracapsular spread with vascular encasement indicating unresectable carotid involvement",
      "B": "Reactive lymphadenopathy with perinodal inflammatory stranding and vessel proximity",
      "C": "Level III nodal metastasis without extracapsular spread based on preserved fat plane",
      "D": "Nodal abscess formation with rim enhancement and central liquefaction necrosis"
    },
    "answer": "A",
    "explanation": "Encasement of more than 270 degrees of the carotid artery by tumor is the accepted CT threshold for unresectable disease, as it predicts inability to achieve a safe surgical margin. Extracapsular spread manifests as irregular nodal margins with loss of surrounding fat planes. Reactive nodes have preserved architecture, and a nodal abscess would show a discrete rim-enhancing fluid collection."
  },
  {
    "id": 204,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "A patient with known right base of tongue SCC undergoes PET/CT. A 0.9 cm right level IIA node demonstrates focal FDG uptake with SUVmax of 6.2. Which imaging criterion best defines this as a pathologic node?",
    "options": {
      "A": "Short-axis diameter exceeding 1.0 cm is required to define any cervical node as pathologic",
      "B": "Focal FDG activity above background in the clinical context of a known primary tumor",
      "C": "Round morphology with a short-to-long axis ratio greater than 0.8 on CT imaging",
      "D": "Central necrosis on CT is the only reliable criterion for nodal metastasis detection"
    },
    "answer": "B",
    "explanation": "PET/CT identifies nodal metastases primarily by metabolic activity rather than size criteria alone. In the setting of a known primary, focal FDG uptake exceeding background mediastinal activity is the defining criterion, allowing detection of metastases in sub-centimeter nodes. Size criteria (>1 cm) apply primarily to CT interpretation and have limited sensitivity for small metastatic nodes. Central necrosis is specific but not required."
  },
  {
    "id": 205,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "A 62-year-old woman with hypopharyngeal SCC has a level IV left neck node measuring 2.2 cm with a cystic center and thick irregular rim enhancement. What does this cystic appearance most likely represent?",
    "options": {
      "A": "Second branchial cleft cyst presenting as a new neck mass in an adult patient",
      "B": "Central necrosis within a metastatic lymph node from the hypopharyngeal primary",
      "C": "Thyroglossal duct cyst located along the expected course of thyroid descent",
      "D": "Lymphangioma with fluid-fluid levels and transspatial extension in the neck"
    },
    "answer": "B",
    "explanation": "In a patient with known primary malignancy, a cystic-appearing neck mass at level IV almost certainly represents a necrotic nodal metastasis rather than a congenital cyst. Central necrosis in metastatic nodes produces cystic appearances on CT. A second branchial cleft cyst is congenital and typically found in younger patients without a known primary; thyroglossal duct cysts are midline; lymphangiomas are multilocular and trans-spatial."
  },
  {
    "id": 206,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "On MRI, a laryngeal SCC demonstrates subglottic extension with cartilage involvement. Which imaging feature on T1 post-contrast MRI best indicates thyroid cartilage invasion?",
    "options": {
      "A": "T2 signal heterogeneity within the cartilage due to normal ossification variation",
      "B": "Enhancement and T1 signal replacement within normally low-signal ossified cartilage",
      "C": "Cortical irregularity of the cartilage on CT without inner table breakthrough",
      "D": "Sclerotic reaction of the cartilage adjacent to the tumor on bone window CT"
    },
    "answer": "B",
    "explanation": "Thyroid cartilage invasion on MRI is best identified by enhancement and T1 hypointense signal replacement within ossified portions of the cartilage that normally appear T1 hyperintense due to fatty marrow. This direct replacement of marrow signal by tumor is the most specific MRI criterion. T2 heterogeneity alone is nonspecific due to normal ossification variation. Sclerotic cartilage reaction on CT may represent reactive change rather than true invasion."
  },
  {
    "id": 207,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "A nasopharyngeal carcinoma demonstrates perineural spread along V3. On MRI, which finding best confirms involvement of the foramen ovale?",
    "options": {
      "A": "Enlargement and abnormal enhancement of the mandibular nerve at foramen ovale",
      "B": "Marrow signal change in the pterygoid plates adjacent to the foramen rotundum",
      "C": "Enhancement along the facial nerve within the parotid gland and stylomastoid foramen",
      "D": "Pterygopalatine fossa fat obliteration indicating spread along the maxillary nerve"
    },
    "answer": "A",
    "explanation": "Perineural tumor spread along V3 to foramen ovale is confirmed by enlargement, enhancement, and abnormal T2 signal of the mandibular nerve at and through the foramen ovale. Marrow changes in the pterygoid plates suggest direct invasion. The facial nerve travels through the stylomastoid foramen (different nerve). Pterygopalatine fossa involvement indicates V2 spread via foramen rotundum, not foramen ovale."
  },
  {
    "id": 208,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "A 55-year-old man with a T2 oral tongue SCC has no palpable cervical nodes. CT demonstrates no nodes exceeding 1 cm. What is the estimated risk of occult nodal metastasis that guides elective neck dissection decisions?",
    "options": {
      "A": "Less than 5% for T2 oral tongue SCC making elective dissection rarely indicated",
      "B": "Approximately 20-30% for T2 oral tongue SCC justifying elective neck dissection",
      "C": "Greater than 50% for any T2 SCC regardless of subsite and depth of invasion",
      "D": "Exactly 15% for T2 oral tongue SCC based on depth of invasion alone criteria"
    },
    "answer": "B",
    "explanation": "T2 oral tongue SCC carries approximately 20-40% risk of occult cervical nodal metastasis, which exceeds the 20% threshold typically used to justify elective neck dissection or elective nodal irradiation. Depth of invasion greater than 4 mm further elevates this risk. The risk is not as low as 5% for T2 tumors nor uniformly above 50% for all T2 SCCs, as subsite and depth of invasion are important modifiers."
  },
  {
    "id": 209,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "Post-treatment CT at 3 months following chemoradiation for a level IIB nodal SCC shows a residual 1.5 cm node with no internal necrosis and mild enhancement. What is the recommended next step?",
    "options": {
      "A": "Immediate surgical salvage neck dissection given persistent nodal disease on CT",
      "B": "PET/CT at 12 weeks post-treatment to assess metabolic response before further intervention",
      "C": "CT-guided biopsy of the residual node to confirm viable tumor before salvage surgery",
      "D": "Observation with repeat CT in 6 months as residual nodes routinely resolve over time"
    },
    "answer": "B",
    "explanation": "Current guidelines recommend PET/CT at 12 weeks post-chemoradiation as the standard assessment for treatment response in head and neck SCC, as it has high negative predictive value for residual viable disease. Immediate neck dissection based on CT alone risks unnecessary surgery for responding disease. CT-guided biopsy is technically challenging and may sample necrotic tissue. Observation alone for 6 months risks delayed treatment of persistent disease."
  },
  {
    "id": 210,
    "domain": "Head and Neck Imaging",
    "chapter": 23,
    "question": "A patient with known oropharyngeal SCC is found to have bilateral level II and III adenopathy. For N-staging purposes under AJCC 8th edition HPV-positive oropharyngeal criteria, what is the N-stage for bilateral nodes all less than 6 cm?",
    "options": {
      "A": "N2b denoting bilateral or contralateral nodal metastasis less than 6 cm in size",
      "B": "N1 for ipsilateral node less than 3 cm and N2a for contralateral node under 6 cm",
      "C": "N2 for bilateral or contralateral cervical nodal metastases all less than 6 cm in size",
      "D": "N3a for bilateral nodes regardless of size under the HPV-positive staging system"
    },
    "answer": "C",
    "explanation": "Under AJCC 8th edition for HPV-positive oropharyngeal SCC, the nodal staging system was revised. Bilateral or contralateral cervical nodal metastases all measuring less than 6 cm are classified as N2. This differs from the HPV-negative staging system. N1 applies to ipsilateral nodes less than 6 cm in the HPV-positive system. N3 is reserved for nodes exceeding 6 cm or clinical ECS."
  },
  {
    "id": 211,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "A 50-year-old presents with a painless left parapharyngeal space mass. CT shows a well-circumscribed fat-containing lesion that displaces the parotid gland anteriorly and the lateral pharyngeal wall medially. What is the most likely diagnosis?",
    "options": {
      "A": "Pleomorphic adenoma arising from the deep lobe of the parotid gland",
      "B": "Parapharyngeal space lipoma arising within the prestyloid compartment fat",
      "C": "Schwannoma of cranial nerve X arising in the poststyloid parapharyngeal space",
      "D": "Second branchial cleft cyst located in the prestyloid parapharyngeal space"
    },
    "answer": "B",
    "explanation": "A fat-containing mass in the prestyloid parapharyngeal space that displaces the parotid anteriorly and pharyngeal wall medially is most consistent with a lipoma. Pleomorphic adenoma would be soft tissue density with enhancement. Schwannomas arise in the poststyloid space (posterior to the styloid process) and are solid enhancing masses. Branchial cleft cysts are fluid density without fat."
  },
  {
    "id": 212,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "On MRI, a prestyloid parapharyngeal space mass demonstrates T1 isointense and T2 hyperintense signal with heterogeneous enhancement. It splays the stylomandibular tunnel and effaces fat between the mass and the parotid gland. What is the most likely diagnosis?",
    "options": {
      "A": "Deep lobe parotid pleomorphic adenoma extending into the prestyloid parapharyngeal space",
      "B": "Vagal paraganglioma arising from the nodose ganglion in the poststyloid space",
      "C": "Parapharyngeal space schwannoma arising from the trigeminal nerve third division",
      "D": "Glomus vagale tumor demonstrating salt-and-pepper signal on T1-weighted imaging"
    },
    "answer": "A",
    "explanation": "A prestyloid parapharyngeal space mass that effaces the fat plane between itself and the deep parotid lobe and splays the stylomandibular tunnel is characteristic of a deep lobe parotid pleomorphic adenoma. The fat plane obliteration indicates parotid origin rather than a true parapharyngeal space primary. Vagal paragangliomas and schwannomas arise in the poststyloid space and typically displace rather than arise from parotid tissue."
  },
  {
    "id": 213,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "A 35-year-old with Ludwig angina has CT showing bilateral submandibular space cellulitis with gas-forming infection extending into the sublingual space. Which anatomical structure is critical to assess for spread to the retropharyngeal space?",
    "options": {
      "A": "The mylohyoid muscle forming the floor of the mouth and sublingual space boundary",
      "B": "The buccopharyngeal fascia separating the retropharyngeal from the danger space",
      "C": "The pterygomandibular raphe connecting the buccinator and superior pharyngeal constrictor",
      "D": "The hyoglossus muscle traversing the posterior sublingual and submandibular spaces"
    },
    "answer": "D",
    "explanation": "The hyoglossus muscle provides a potential pathway for infection to spread from the sublingual space posteriorly to communicate with the parapharyngeal and retropharyngeal spaces, which is critical in Ludwig angina. The mylohyoid separates the sublingual from the submandibular space but its posterior free edge allows communication. The buccopharyngeal fascia is relevant to retropharyngeal/danger space anatomy but is not the key pathway from the floor of mouth."
  },
  {
    "id": 214,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "CT demonstrates a well-defined low-density mass in the right parotid gland with posterior acoustic enhancement-equivalent findings and thin rim enhancement. The patient is asymptomatic. What is the most likely diagnosis?",
    "options": {
      "A": "Warthin tumor in the parotid tail with bilateral synchronous lesions in older males",
      "B": "Parotid lymphoepithelial cyst commonly associated with HIV infection and parotid enlargement",
      "C": "Mucoepidermoid carcinoma of the parotid with low-grade histology and cystic change",
      "D": "Simple parotid retention cyst from ductal obstruction with no internal complexity"
    },
    "answer": "D",
    "explanation": "A well-defined low-density thin-rimmed parotid lesion in an asymptomatic patient most likely represents a simple retention cyst from ductal obstruction. Warthin tumors occur in older males, are often bilateral, and have heterogeneous internal signal. Lymphoepithelial cysts in HIV patients are typically multiple and bilateral. Mucoepidermoid carcinoma would show thicker walls, internal nodularity, and a less benign appearance."
  },
  {
    "id": 215,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "A 65-year-old man presents with facial nerve palsy and a heterogeneous enhancing right parotid mass with poorly defined margins and perineural spread along the facial nerve. What is the most likely diagnosis?",
    "options": {
      "A": "Pleomorphic adenoma with malignant transformation showing focal nodularity and rapid growth",
      "B": "Parotid adenoid cystic carcinoma with characteristic perineural spread along the facial nerve",
      "C": "Warthin tumor with facial nerve involvement due to inflammatory change and adhesion",
      "D": "Non-Hodgkin lymphoma of the parotid with bilateral enlarged intraparotid lymph nodes"
    },
    "answer": "B",
    "explanation": "Adenoid cystic carcinoma of the parotid has a characteristic propensity for perineural spread, making it the most likely diagnosis when facial nerve palsy is combined with perineural tumor extension on imaging. It may have a deceptively well-defined appearance on imaging despite perineural spread. Pleomorphic adenoma malignant transformation occurs but is less strongly associated with perineural spread. Warthin tumors are typically bilateral and benign."
  },
  {
    "id": 216,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "On ultrasound, a thyroid nodule demonstrates microcalcifications, taller-than-wide shape, and irregular margins measuring 1.2 cm. Under ACR TIRADS classification, what category does this nodule receive?",
    "options": {
      "A": "TIRADS 3 (mildly suspicious) with less than 5% malignancy risk on ultrasound",
      "B": "TIRADS 4 (moderately suspicious) with 5-20% malignancy risk requiring core biopsy",
      "C": "TIRADS 5 (highly suspicious) with greater than 20% malignancy risk recommending FNA",
      "D": "TIRADS 2 (not suspicious) with less than 1% malignancy risk requiring only surveillance"
    },
    "answer": "C",
    "explanation": "A nodule with microcalcifications (3 points), taller-than-wide shape (3 points), and irregular margins (2 points) accumulates 8 or more ACR TIRADS points, placing it in TIRADS 5 (highly suspicious) with greater than 20% malignancy risk, for which FNA is recommended at 1 cm or greater. TIRADS 4 corresponds to 7 points. TIRADS 3 corresponds to 3-4 points. This nodule's combination of high-suspicion features clearly exceeds TIRADS 4."
  },
  {
    "id": 217,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "MRI shows a retropharyngeal space abscess extending from C1 to C6 with enhancement of the prevertebral fascia and edema extending behind the danger space. What is the most feared complication of untreated extension?",
    "options": {
      "A": "Mediastinitis from spread along the danger space to the posterior mediastinum",
      "B": "Cavernous sinus thrombosis from direct spread along the carotid space superiorly",
      "C": "Atlanto-axial instability from ligamentous erosion by the adjacent abscess cavity",
      "D": "Internal carotid artery pseudoaneurysm from direct enzymatic erosion of the vessel"
    },
    "answer": "A",
    "explanation": "The danger space (also called space 4) lies posterior to the retropharyngeal space and extends from the skull base to the diaphragm, providing a direct pathway for infection to descend into the posterior mediastinum causing descending necrotizing mediastinitis, which carries high mortality. Cavernous sinus thrombosis results from spread via the carotid space or ophthalmic veins. Atlanto-axial instability and carotid pseudoaneurysm are less common complications."
  },
  {
    "id": 218,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "A 40-year-old woman has a solitary 2 cm right thyroid nodule. Technetium-99m pertechnetate scan shows the nodule to be cold. What is the approximate malignancy risk for a cold thyroid nodule on radionuclide imaging?",
    "options": {
      "A": "Less than 1% malignancy risk because cold nodules are almost always cystic benign lesions",
      "B": "Approximately 5-15% malignancy risk requiring further evaluation with ultrasound and FNA",
      "C": "Greater than 50% malignancy risk because cold nodules uniformly indicate papillary carcinoma",
      "D": "Exactly 25% malignancy risk based on established radionuclide scanning thresholds alone"
    },
    "answer": "B",
    "explanation": "Cold thyroid nodules (those that do not take up radiotracer) have approximately 5-15% malignancy risk. While most cold nodules are benign (colloid cysts, follicular adenomas), they require further evaluation with ultrasound and FNA given this non-trivial malignancy risk. Hot nodules (autonomous) are almost always benign. The malignancy risk for cold nodules is not greater than 50%, as the majority are benign follicular lesions."
  },
  {
    "id": 219,
    "domain": "Head and Neck Imaging",
    "chapter": 24,
    "question": "CT demonstrates a carotid space mass at the carotid bifurcation that splays the internal and external carotid arteries. The mass shows intense heterogeneous enhancement. What is the most likely diagnosis?",
    "options": {
      "A": "Carotid body paraganglioma arising from chemoreceptor cells at the carotid bifurcation",
      "B": "Vagal schwannoma arising from the vagus nerve in the posterior carotid space",
      "C": "Cervical sympathetic chain paraganglioma displacing the carotid artery anteriorly",
      "D": "Internal carotid artery pseudoaneurysm from atherosclerotic disease and vessel wall injury"
    },
    "answer": "A",
    "explanation": "Splaying of the internal and external carotid arteries (the lyre sign on angiography) with intense enhancement at the carotid bifurcation is pathognomonic for carotid body paraganglioma. These are highly vascular tumors of chemoreceptor cells. Vagal schwannomas arise more superiorly in the neck and displace the carotid anteriorly without splaying. Sympathetic chain paragangliomas and pseudoaneurysms do not produce the characteristic carotid splaying pattern."
  },
  {
    "id": 220,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "On MRI, the normal conus medullaris is identified as a tapered structure ending at what expected vertebral level in a healthy adult?",
    "options": {
      "A": "T12 vertebral level in all healthy adults without spinal cord tethering present",
      "B": "Between T12 and L2 with a mean at the L1 vertebral body level in adults",
      "C": "L3 vertebral level representing the lower limit of normal in the adult spine",
      "D": "S1 vertebral level as the conus descends to the sacrum in normal adults"
    },
    "answer": "B",
    "explanation": "In adults, the conus medullaris normally terminates between T12 and L2, with the mean ending at the L1 vertebral body. Termination below L2-L3 disc level raises concern for a tethered cord, particularly if associated with fatty infiltration or a thickened filum terminale. The conus does not normally extend to L3 in adults. The filum terminale continues from the conus tip to the sacrum but the conus itself does not reach S1."
  },
  {
    "id": 221,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "On axial MRI of the lumbar spine at L4-L5, the nerve roots descending in the lateral recess to exit at L5-S1 are identified. These roots traverse which zone before exiting through the neural foramen?",
    "options": {
      "A": "The central zone within the spinal canal medial to the pedicle margin bilaterally",
      "B": "The subarticular zone between the medial pedicle wall and the lateral thecal sac margin",
      "C": "The foraminal zone bounded by the pedicles superiorly and inferiorly at the disc level",
      "D": "The extraforaminal zone lateral to the lateral pedicle margin in the paraspinal fat"
    },
    "answer": "B",
    "explanation": "The subarticular zone (lateral recess) is the region between the medial pedicle wall and the lateral margin of the thecal sac. Nerve roots descend through this zone before entering the neural foramen. The central zone is the main spinal canal medial to the pedicles. The foraminal zone is within the neural foramen bounded by pedicles superiorly and inferiorly. The extraforaminal zone is lateral to the foramen where the exiting root lies in epidural fat."
  },
  {
    "id": 222,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "On sagittal MRI of the lumbar spine, the normal nucleus pulposus demonstrates T2 hyperintensity. This signal reflects which normal biochemical property of the nucleus?",
    "options": {
      "A": "High proteoglycan and water content within the nucleus providing hydrostatic pressure",
      "B": "Type I collagen fiber organization creating anisotropic water diffusion within the disc",
      "C": "Vascular supply from vertebral endplate vessels perfusing the central nucleus directly",
      "D": "Fibrocartilaginous composition of the inner annulus providing structural rigidity"
    },
    "answer": "A",
    "explanation": "The T2 hyperintensity of the normal nucleus pulposus reflects its high proteoglycan (aggrecan) and water content, which binds water to create hydrostatic pressure enabling the disc to resist compressive loads. Loss of this T2 signal (disc degeneration/desiccation) reflects proteoglycan breakdown and water loss. The outer annulus fibrosus contains type I collagen. The disc is avascular in adults, relying on diffusion from endplate vessels rather than direct vascular supply."
  },
  {
    "id": 223,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "At what cervical level does the C5 nerve root exit the neural foramen in a patient with normal anatomy and no transitional segments?",
    "options": {
      "A": "The C4-C5 intervertebral foramen with the C5 root exiting above the C5 pedicle",
      "B": "The C5-C6 intervertebral foramen with the C5 root exiting below the C5 pedicle",
      "C": "The C3-C4 intervertebral foramen because cervical roots exit above their numbered vertebra",
      "D": "The C6-C7 intervertebral foramen following the same pattern as lumbar nerve roots"
    },
    "answer": "A",
    "explanation": "In the cervical spine, nerve roots exit above the pedicle of the same numbered vertebra, so C5 exits through the C4-C5 foramen above the C5 pedicle. There are 8 cervical nerve roots but only 7 cervical vertebrae. C1 exits above C1, and the numbering shift occurs at C7-T1 where C8 exits below the C7 pedicle. This is opposite the lumbar pattern where L4 exits through the L4-L5 foramen below the L4 pedicle."
  },
  {
    "id": 224,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "Sagittal T2 MRI of the cervical spine shows a thin linear hypointense line within the mid-cord at C3-C4 during flexion imaging. What normal anatomical structure does this represent?",
    "options": {
      "A": "The central canal of the spinal cord representing the ependymal-lined CSF space",
      "B": "Physiologic cord flattening artifact from partial volume averaging with the CSF space",
      "C": "The posterior longitudinal ligament band creating a linear hypointense impression",
      "D": "The dorsal median sulcus of the cord dividing the posterior funiculi bilaterally"
    },
    "answer": "A",
    "explanation": "A thin linear T2 hypointense line within the central spinal cord represents the normal central canal (ependymal canal), which is filled with CSF and appears as a linear structure on high-resolution T2 imaging. This should not be mistaken for a syrinx, which would be a fluid-filled cavity of larger diameter with well-defined walls. The dorsal median sulcus is a surface structure, not an intramedullary finding."
  },
  {
    "id": 225,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "On axial CT of the lumbar spine, the posterior elements demonstrate a paired ossification forming the facet joints. The superior articular processes of L4 articulate with which articular processes to form the L3-L4 facet joints?",
    "options": {
      "A": "Inferior articular processes of L3 forming the L3-L4 zygapophyseal joint bilaterally",
      "B": "Superior articular processes of L3 forming the L3-L4 joint via endplate apposition",
      "C": "Inferior articular processes of L4 in a self-articulating arrangement unique to lumbar spine",
      "D": "Superior articular processes of L5 with the joint at L4-L5 labeled as the L3-L4 level"
    },
    "answer": "A",
    "explanation": "The L3-L4 facet joints are formed by the inferior articular processes of L3 articulating with the superior articular processes of L4. The inferior articular processes face anterolaterally and the superior articular processes face posteromedially in the lumbar spine. This anatomical relationship is consistent throughout the spine. The lumbar facets are oriented primarily in the sagittal plane, predisposing to rotational instability."
  },
  {
    "id": 226,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "On MRI, the ligamentum flavum is identified as a paired T1 hypointense structure in the posterior epidural space. What is the normal maximum thickness of the ligamentum flavum in adults?",
    "options": {
      "A": "2 mm maximum normal thickness with any measurement over 2 mm indicating hypertrophy",
      "B": "4 mm maximum normal thickness in adults with measurements over 4 mm indicating hypertrophy",
      "C": "8 mm maximum normal thickness with any measurement under 8 mm considered within normal limits",
      "D": "6 mm maximum normal thickness in the cervical spine and 5 mm in the lumbar spine"
    },
    "answer": "B",
    "explanation": "The normal ligamentum flavum measures up to 4 mm in thickness. Hypertrophy is defined as greater than 4-5 mm and contributes to central canal stenosis, particularly in the lumbar spine where it forms the posterior border of the central canal. Ligamentum flavum hypertrophy, combined with disc bulging and facet joint hypertrophy, is the classic triad of degenerative central canal stenosis."
  },
  {
    "id": 227,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "A Schmorl node is identified on lumbar spine MRI as a focal endplate depression with disc material herniation into the vertebral body. Which Modic type change would be expected acutely with a new Schmorl node?",
    "options": {
      "A": "Modic Type I change with T1 hypointensity and T2 hyperintensity indicating acute edema",
      "B": "Modic Type II change with T1 and T2 hyperintensity indicating fatty marrow conversion",
      "C": "Modic Type III change with T1 and T2 hypointensity indicating subchondral sclerosis",
      "D": "No Modic change because Schmorl nodes do not affect adjacent vertebral marrow signal"
    },
    "answer": "A",
    "explanation": "An acute Schmorl node causes vertebral endplate disruption and adjacent marrow edema, manifesting as Modic Type I change with T1 hypointensity and T2 hyperintensity (reflecting edema and inflammatory hyperemia). Over time, this can evolve to Modic Type II (fatty conversion) or Type III (sclerosis). Schmorl nodes absolutely affect adjacent marrow signal, particularly in the acute and subacute phases."
  },
  {
    "id": 228,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 25,
    "question": "On MRI of the thoracic spine, the dentate ligaments are identified as lateral cord attachments to the dura. How many dentate ligaments are present on each side in the thoracic spine?",
    "options": {
      "A": "12 pairs corresponding to each thoracic spinal segment and nerve root level",
      "B": "21 total dentate ligaments with an irregular pattern of spacing along the cord",
      "C": "One pair at each intervertebral disc level for a total of 12 pairs in the thoracic spine",
      "D": "The dentate ligaments are not present in the thoracic spine but only in the cervical region"
    },
    "answer": "A",
    "explanation": "The dentate ligaments are paired lateral attachments between the pia mater covering the spinal cord and the dura mater. There are 21 pairs in total spanning the cervical and thoracic spine, with approximately one pair between each spinal segment. They are continuous structures present throughout both the cervical and thoracic regions, terminating at approximately T12. They stabilize the cord within the dural sac and serve as landmarks during spine surgery."
  },
  {
    "id": 229,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "MRI demonstrates L4-L5 disc material that extends beyond the posterior disc margin but remains confined within the outer annular fibers. What is the correct nomenclature for this finding according to the North American Spine Society classification?",
    "options": {
      "A": "Disc protrusion where the base is wider than the dome of the herniated disc material",
      "B": "Disc extrusion where disc material extends beyond the annular margin into the epidural space",
      "C": "Disc bulge representing diffuse extension of disc material beyond the disc margin circumferentially",
      "D": "Disc sequestration indicating a free disc fragment with no continuity to the parent disc"
    },
    "answer": "A",
    "explanation": "A disc protrusion is defined as disc material extending beyond the posterior disc margin where the base of the herniation is wider than the dome, indicating the outer annular fibers remain intact. A disc extrusion is when disc material extends through the outer annular fibers into the epidural space with the dome wider than the base. A disc bulge is a diffuse circumferential extension. Sequestration is a free fragment with no continuity to the disc."
  },
  {
    "id": 230,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "A 55-year-old woman presents with left leg pain radiating to the great toe. MRI shows a left paracentral L4-L5 disc extrusion contacting the descending L5 nerve root in the lateral recess. What dermatome distribution does this predict?",
    "options": {
      "A": "Medial aspect of the knee and anteromedial leg representing L4 dermatomal distribution",
      "B": "Dorsum of foot and great toe with extension to lateral calf representing L5 distribution",
      "C": "Lateral foot and heel with absent Achilles reflex representing S1 dermatomal distribution",
      "D": "Anterior thigh and knee extension weakness representing L3 dermatomal distribution"
    },
    "answer": "B",
    "explanation": "L5 nerve root compression produces pain and sensory disturbance in the dorsum of the foot and great toe, with weakness of dorsiflexion (extensor hallucis longus, tibialis anterior). The L4 dermatomal distribution covers the medial leg and knee. S1 involves the lateral foot, heel, and Achilles reflex. An L4-L5 disc extrusion affecting the descending L5 root in the lateral recess would produce L5 symptoms, not L4 symptoms (which would require L3-L4 pathology)."
  },
  {
    "id": 231,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "On MRI, T1 hyperintensity and T2 hyperintensity is noted in the vertebral endplate marrow adjacent to a degenerated L3-L4 disc. What Modic classification type does this represent and what does it indicate histologically?",
    "options": {
      "A": "Modic Type I indicating vascularized fibrous tissue with inflammatory endplate changes",
      "B": "Modic Type II indicating fatty marrow conversion of the subchondral endplate bone marrow",
      "C": "Modic Type III indicating subchondral bone sclerosis with low signal on all sequences",
      "D": "Modic Type 0 indicating normal marrow signal with no degenerative endplate change"
    },
    "answer": "B",
    "explanation": "Modic Type II changes are characterized by T1 hyperintensity and T2 hyperintensity in the vertebral endplate marrow, reflecting fatty marrow conversion (yellow marrow replacement) of the subchondral bone. This is the most common type and is often stable. Type I shows T1 hypo and T2 hyperintensity (edema/vascular fibrous tissue). Type III shows T1 and T2 hypointensity (sclerosis). Type II is generally associated with less inflammatory activity than Type I."
  },
  {
    "id": 232,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "A patient with cervical myelopathy has MRI showing C5-C6 disc osteophyte complex with AP canal diameter of 9 mm and T2 hyperintensity within the cord. What AP diameter threshold defines significant cervical canal stenosis causing myelopathy?",
    "options": {
      "A": "AP diameter less than 13 mm defines stenosis and correlates with myelopathy risk",
      "B": "AP diameter less than 10 mm defines critical stenosis associated with myelopathy development",
      "C": "AP diameter less than 7 mm is required before myelopathy can develop from stenosis",
      "D": "AP diameter less than 15 mm is the threshold for mild stenosis requiring surgical consideration"
    },
    "answer": "B",
    "explanation": "An AP canal diameter of less than 10 mm is the threshold for critical cervical stenosis associated with cervical spondylotic myelopathy. Diameters between 10-13 mm represent relative stenosis with risk during dynamic loading. The cord itself occupies approximately 60-70% of the canal, and below 10 mm there is insufficient CSF buffer to protect the cord from compressive forces. This patient at 9 mm has cord signal change confirming functionally significant compression."
  },
  {
    "id": 233,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "On MRI, a lumbar disc herniation is identified that has migrated superiorly behind the vertebral body, well above the disc space, with no connection seen to the parent disc on any imaging plane. What is this classified as?",
    "options": {
      "A": "Disc protrusion with cranial migration along the posterior longitudinal ligament",
      "B": "Disc extrusion with rostral migration indicating intact disc-fragment continuity",
      "C": "Disc sequestration representing a free fragment with lost continuity to the parent disc",
      "D": "Intravertebral disc herniation or Schmorl node within the vertebral body endplate"
    },
    "answer": "C",
    "explanation": "Disc sequestration is defined as herniated disc material that has completely separated from the parent disc with no demonstrable continuity on any imaging plane. These fragments can migrate superiorly or inferiorly, sometimes significantly. This differs from an extrusion where continuity can be traced. Sequestered fragments may be more likely to resolve over time due to phagocytosis or may require surgical removal if causing persistent symptoms."
  },
  {
    "id": 234,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "A 70-year-old man has multilevel lumbar spondylosis with neurogenic claudication. MRI shows severe L3-L4 central canal stenosis with a 30% anterior listhesis of L3 on L4. What is the primary degenerative mechanism causing this anterolisthesis?",
    "options": {
      "A": "Pars interarticularis stress fracture (spondylolysis) allowing forward vertebral slippage",
      "B": "Degenerative facet joint arthropathy with cartilage loss and facet remodeling at L3-L4",
      "C": "Pathological fracture from metastatic disease weakening the L3 pedicle and posterior elements",
      "D": "Congenital short pedicles creating inherent sagittal instability and anterior slippage"
    },
    "answer": "B",
    "explanation": "Degenerative spondylolisthesis (anterolisthesis without spondylolysis) is caused by facet joint degeneration with cartilage loss, facet remodeling, and disc degeneration, allowing anterior translation of the superior vertebral body. It most commonly occurs at L4-L5 in women over 60. Spondylolysis (pars fracture) causes isthmic spondylolisthesis in younger patients. Metastatic disease and congenital short pedicles are different mechanisms requiring different imaging features for diagnosis."
  },
  {
    "id": 235,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "CT myelogram of the lumbar spine shows a filling defect in the contrast column at L2-L3 that indents the thecal sac from the posterior and lateral right side. Foraminal patency is preserved bilaterally. What is the most likely anatomical structure causing this finding?",
    "options": {
      "A": "Right paracentral disc extrusion compressing the thecal sac and descending right L3 root",
      "B": "Hypertrophied right ligamentum flavum and facet joint complex causing posterior lateral canal compromise",
      "C": "Right foraminal disc herniation compressing the exiting L2 root within the neural foramen",
      "D": "Epidural lipomatosis from corticosteroid excess causing diffuse posterior canal compression"
    },
    "answer": "B",
    "explanation": "A filling defect indenting the thecal sac from the posterior and lateral side at L2-L3 with preserved foraminal patency is characteristic of hypertrophied ligamentum flavum and facet joint complex. The ligamentum flavum and facet capsule form the posterior lateral wall of the canal. A disc herniation would create an anterior filling defect. A foraminal disc would affect the foraminal space. Epidural lipomatosis causes diffuse compression, not a focal posterior lateral defect."
  },
  {
    "id": 236,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "MRI shows loss of normal T2 signal in the C5-C6 disc with endplate irregularity but no T2 hyperintensity within the adjacent cord. Using a standardized grading system, how would this disc degeneration typically be classified?",
    "options": {
      "A": "Pfirrmann Grade I representing normal disc with bright homogeneous T2 signal and normal height",
      "B": "Pfirrmann Grade III representing inhomogeneous grey disc signal with slight height reduction",
      "C": "Pfirrmann Grade V representing black collapsed disc with no distinction between nucleus and annulus",
      "D": "Pfirrmann Grade II representing inhomogeneous white disc with hypointense horizontal band"
    },
    "answer": "B",
    "explanation": "The Pfirrmann grading system classifies disc degeneration on T2 sagittal MRI. Grade I is normal (bright, homogeneous, normal height). Grade II shows inhomogeneous signal with a horizontal band but preserved height. Grade III shows inhomogeneous grey signal with slight height reduction and unclear nucleus-annulus distinction. Grade IV shows dark inhomogeneous signal with moderate height loss. Grade V shows black, collapsed disc. Loss of T2 signal with endplate irregularity and slight height loss corresponds to Grade III."
  },
  {
    "id": 237,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "A patient reports bilateral leg symptoms that are worsened by standing and walking but relieved by sitting and forward flexion. MRI confirms L4-L5 central canal stenosis measuring 8 mm AP diameter. What is the clinical syndrome name for this presentation?",
    "options": {
      "A": "Vascular claudication from peripheral arterial disease with absent pedal pulses bilaterally",
      "B": "Neurogenic claudication from lumbar spinal stenosis with positional symptom exacerbation",
      "C": "Cauda equina syndrome from acute complete canal compromise requiring emergency surgery",
      "D": "Tarsal tunnel syndrome from posterior tibial nerve entrapment at the medial ankle"
    },
    "answer": "B",
    "explanation": "Neurogenic claudication results from lumbar spinal stenosis causing ischemia and direct compression of cauda equina nerve roots during upright loading of the stenotic canal. Characteristically, symptoms worsen with standing and walking but improve with sitting and forward flexion (which opens the canal). Vascular claudication is not positionally dependent on spine position and is associated with absent pulses. Cauda equina syndrome involves acute bowel/bladder dysfunction, not claudication."
  },
  {
    "id": 238,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "On CT of the cervical spine, a calcified posterior longitudinal ligament is identified causing moderate canal stenosis at C3-C5. This condition is most prevalent in which patient population?",
    "options": {
      "A": "Young athletic patients with repetitive cervical hyperflexion injury and disc degeneration",
      "B": "Patients of Japanese or other East Asian ancestry with higher genetic predisposition",
      "C": "Elderly patients on long-term corticosteroid therapy causing ligamentous calcification",
      "D": "Patients with diffuse idiopathic skeletal hyperostosis and flowing anterior spinal osteophytes"
    },
    "answer": "B",
    "explanation": "Ossification of the posterior longitudinal ligament (OPLL) has a significantly higher prevalence in East Asian populations, particularly Japanese individuals, where the prevalence is approximately 2-4% versus less than 1% in Western populations. A genetic predisposition involving COL6A1 and other genes has been identified. While DISH is associated with hyperostosis, OPLL is a distinct entity with a strong East Asian genetic predisposition that is unrelated to steroid therapy or athletic activity."
  },
  {
    "id": 239,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 26,
    "question": "MRI demonstrates right L5-S1 foraminal stenosis with compression of the exiting L5 nerve root. The primary structures contributing to foraminal stenosis at this level include disc height loss and which additional structure?",
    "options": {
      "A": "Posterior longitudinal ligament ossification projecting laterally into the neural foramen",
      "B": "Superior articular process hypertrophy of S1 encroaching on the inferior foramen",
      "C": "Ligamentum flavum hypertrophy extending anteriorly into the foraminal space from posteriorly",
      "D": "Uncinate process hypertrophy from uncovertebral joint degeneration at the L5-S1 level"
    },
    "answer": "B",
    "explanation": "Lumbar foraminal stenosis results from a combination of disc height loss (reducing foraminal vertical height) and superior articular process hypertrophy from facet degeneration, which encroaches on the inferior and posterior aspect of the neural foramen. The ligamentum flavum contributes to lateral recess stenosis but does not extend significantly into the foramen. Uncovertebral joints are found in the cervical spine, not the lumbar spine."
  },
  {
    "id": 240,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "MRI of the thoracic spine shows an intramedullary tumor at T4-T7 with central canal enhancement, cord expansion, and associated syringomyelia both above and below the lesion. What is the most likely diagnosis?",
    "options": {
      "A": "Spinal cord astrocytoma infiltrating the cord parenchyma with indistinct tumor margins",
      "B": "Spinal cord ependymoma with central location, hemorrhagic cap sign, and associated syrinx",
      "C": "Spinal cord hemangioblastoma with a mural nodule and large associated peritumoral cyst",
      "D": "Spinal cord metastasis with leptomeningeal enhancement from systemic primary malignancy"
    },
    "answer": "B",
    "explanation": "Ependymoma is the most common intramedullary tumor in adults, typically arising centrally from ependymal cells, showing central enhancement, cord expansion, and associated rostral and caudal syringomyelia. The hemorrhagic cap sign (hemosiderin capping at the poles due to prior hemorrhage) is characteristic of ependymoma. Astrocytomas tend to be eccentric, ill-defined, and more common in children. Hemangioblastomas show a mural nodule with large cyst."
  },
  {
    "id": 241,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "A 30-year-old woman presents with a second episode of transverse myelitis following optic neuritis 2 years prior. MRI shows a T2 hyperintense cord lesion extending over 3 vertebral segments at C3-C5. CSF anti-AQP4 antibody is positive. What is the diagnosis?",
    "options": {
      "A": "Multiple sclerosis with longitudinally extensive cord lesion atypical for relapsing remitting MS",
      "B": "Neuromyelitis optica spectrum disorder with anti-AQP4 seropositivity and LETM pattern",
      "C": "Anti-MOG antibody disease with bilateral optic neuritis and short cord lesion pattern",
      "D": "Sarcoidosis of the spinal cord with central canal leptomeningeal enhancement pattern"
    },
    "answer": "B",
    "explanation": "The combination of transverse myelitis with a longitudinally extensive transverse myelitis (LETM) lesion spanning 3 or more vertebral segments, prior optic neuritis, and positive anti-AQP4 (aquaporin-4) antibodies is diagnostic of neuromyelitis optica spectrum disorder (NMOSD). MS cord lesions are typically short (<2 segments), peripheral, and asymmetric. Anti-MOG disease can produce LETM but is AQP4 seronegative. Sarcoidosis has a different imaging pattern."
  },
  {
    "id": 242,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "Axial T2 MRI at the level of a thoracic cord infarction shows T2 hyperintensity involving the anterior two-thirds of the cord bilaterally with sparing of the posterior columns. What is this pattern called and what vessel does it reflect?",
    "options": {
      "A": "Central cord syndrome pattern from posterior spinal artery territory infarction bilaterally",
      "B": "Owl eye sign or snake eye sign reflecting anterior spinal artery territory infarction pattern",
      "C": "Brown-Sequard pattern from hemicord infarction in the posterior spinal artery territory",
      "D": "Complete cord ischemia pattern from anterior and posterior spinal artery simultaneous occlusion"
    },
    "answer": "B",
    "explanation": "The owl eye or snake eye sign describes bilateral symmetric T2 hyperintensity in the anterior horn cells of the spinal cord, reflecting anterior spinal artery territory infarction affecting the anterior two-thirds of the cord while sparing the posterior columns (posterior spinal arteries). This results in the clinical syndrome of anterior cord syndrome: paraplegia with loss of pain/temperature but preserved proprioception and vibration. The central cord syndrome has a different pattern and mechanism."
  },
  {
    "id": 243,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "A 45-year-old HIV-positive patient with CD4 count of 50 develops progressive myelopathy. MRI shows diffuse symmetric T2 hyperintensity involving the lateral and posterior columns of the cervical and thoracic cord without enhancement. What is the most likely diagnosis?",
    "options": {
      "A": "CMV myelitis with nerve root enhancement and radiculopathy in severely immunosuppressed patients",
      "B": "HIV vacuolar myelopathy involving the lateral and posterior columns in advanced AIDS",
      "C": "Toxoplasma myelitis with ring-enhancing intramedullary lesions in severe immunosuppression",
      "D": "Primary CNS lymphoma of the spinal cord with homogeneous enhancement in HIV patients"
    },
    "answer": "B",
    "explanation": "HIV vacuolar myelopathy is the most common cause of myelopathy in AIDS, occurring with low CD4 counts. It causes vacuolar degeneration of the lateral and posterior columns (similar to subacute combined degeneration), producing symmetric T2 hyperintensity without enhancement or mass effect. CMV myelitis typically shows nerve root enhancement. Toxoplasma and CNS lymphoma typically show enhancing lesions. The non-enhancing symmetric pattern is characteristic of HIV vacuolar myelopathy."
  },
  {
    "id": 244,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "MRI of the lumbar spine demonstrates a well-circumscribed intradural extramedullary mass at L2 that is isointense to cord on T1 and hyperintense on T2 with uniform enhancement and a CSF cleft sign. What is the most likely diagnosis?",
    "options": {
      "A": "Myxopapillary ependymoma arising from ependymal cells of the filum terminale at the conus",
      "B": "Spinal meningioma with dural tail sign and broad-based dural attachment at L2",
      "C": "Nerve sheath tumor (schwannoma or neurofibroma) within the cauda equina nerve roots",
      "D": "Spinal cord drop metastasis from intracranial medulloblastoma lining the cauda equina"
    },
    "answer": "A",
    "explanation": "Myxopapillary ependymoma is the most common intramedullary tumor in the cauda equina/filum terminale region, arising from ependymal cells of the filum terminale. At L2 in the region of the conus/cauda equina, it presents as a well-circumscribed intradural extramedullary or intramedullary mass with T2 hyperintensity, uniform enhancement, and the classic sausage-shaped morphology. Meningiomas are rare in the lumbar region. Schwannomas are also well-circumscribed but have different signal characteristics."
  },
  {
    "id": 245,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "A 25-year-old presents with acute onset flaccid paralysis following a febrile illness. MRI shows T2 hyperintensity specifically involving the anterior horn cells of the cervical cord in a longitudinally extensive pattern. Which condition is this most consistent with?",
    "options": {
      "A": "Acute flaccid myelitis associated with enterovirus D68 infection affecting anterior horn cells",
      "B": "Transverse myelitis from MS affecting the central cord in a complete transverse pattern",
      "C": "Spinal cord infarction from anterior spinal artery occlusion after thoracic aortic surgery",
      "D": "Poliomyelitis from wild-type poliovirus causing focal anterior horn cell destruction"
    },
    "answer": "A",
    "explanation": "Acute flaccid myelitis (AFM) is a polio-like syndrome predominantly affecting children and young adults, strongly associated with enterovirus D68 and D-A71. MRI characteristically shows T2 signal abnormality restricted to the anterior horn cells (gray matter) in a longitudinally extensive pattern, producing flaccid paralysis. This imaging pattern of exclusive gray matter involvement helps distinguish AFM from MS (white matter) and anterior cord infarction (both gray and white matter in the anterior two-thirds)."
  },
  {
    "id": 246,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "On MRI, an intramedullary lesion of the cervical cord demonstrates T1 hypointensity, T2 hyperintensity, and ring enhancement with surrounding edema in a patient with known lung cancer. What is the most likely diagnosis?",
    "options": {
      "A": "Multiple sclerosis plaque in the cervical cord with incomplete ring enhancement pattern",
      "B": "Intramedullary spinal cord metastasis from lung cancer with ring-enhancing pattern",
      "C": "Spinal cord abscess from hematogenous seeding of the intramedullary space in cancer",
      "D": "Radiation myelopathy from prior thoracic radiation therapy to the mediastinum"
    },
    "answer": "B",
    "explanation": "Intramedullary spinal cord metastases from systemic cancer (lung, breast, renal cell, melanoma) present as ring-enhancing intramedullary lesions with surrounding T2 edema disproportionate to the size of the enhancing lesion (the flame sign). In a patient with known lung cancer, this imaging constellation is diagnostic of cord metastasis. MS plaques rarely ring-enhance in the cord. Cord abscesses are very rare and typically associated with septicemia. Radiation myelopathy is diffuse without ring enhancement."
  },
  {
    "id": 247,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "MRI shows a well-circumscribed T1 hypointense, T2 hyperintense intramedullary cervical cord lesion at C1-C2 with peripheral T2 hypointensity (hemosiderin rim) and avid uniform enhancement. No syrinx is present. What is the most likely diagnosis?",
    "options": {
      "A": "Cavernous malformation of the spinal cord with the classic popcorn ball appearance",
      "B": "Spinal cord ependymoma with peripheral hemosiderin cap from repeated microhemorrhages",
      "C": "Hemangioblastoma of the spinal cord with mural nodule and peritumoral cyst formation",
      "D": "Cord contusion from hyperextension injury with evolving hemorrhagic transformation"
    },
    "answer": "B",
    "explanation": "An intramedullary lesion with peripheral hemosiderin rim (cap sign) and avid uniform enhancement is characteristic of spinal cord ependymoma. The peripheral hemosiderin results from repeated small hemorrhages at the tumor poles over time. Hemangioblastomas have a mural nodule with a large cyst rather than a hemosiderin rim. Cavernous malformations show the classic popcorn ball appearance with mixed signal and no enhancement. Cord contusion would have clinical history of trauma."
  },
  {
    "id": 248,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "A patient develops subacute combined degeneration of the spinal cord. MRI shows T2 hyperintensity in the posterior columns and lateral corticospinal tracts. What is the most common metabolic etiology of this MRI pattern?",
    "options": {
      "A": "Vitamin B12 (cobalamin) deficiency causing posterior and lateral column demyelination",
      "B": "Copper deficiency myeloneuropathy with identical imaging pattern to B12 deficiency",
      "C": "Vitamin E deficiency causing spinocerebellar ataxia and posterior column involvement",
      "D": "Nitrous oxide toxicity causing functional B12 deficiency with posterior column changes"
    },
    "answer": "A",
    "explanation": "Subacute combined degeneration most commonly results from vitamin B12 (cobalamin) deficiency, causing symmetric T2 hyperintensity in the posterior columns and lateral corticospinal tracts due to myelin synthesis failure. This inverted V sign in the posterior cord on axial T2 is characteristic. Copper deficiency can cause an identical pattern (myeloneuropathy) and should be considered when B12 is normal. Nitrous oxide abuse causes functional B12 deficiency but is less common than dietary/absorptive deficiency."
  },
  {
    "id": 249,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 27,
    "question": "MRI shows a heterogeneous intramedullary cervical cord mass with areas of T1 hyperintensity, T2 heterogeneity, and no definable enhancement in a 35-year-old patient. Susceptibility-weighted imaging shows a peripheral low-signal ring. What is the most likely diagnosis?",
    "options": {
      "A": "Spinal cord ependymoma with hemorrhagic caps at the tumor poles and central enhancement",
      "B": "Spinal cord cavernous malformation with hemosiderin ring and mixed-signal blood products",
      "C": "Spinal cord astrocytoma with hemorrhagic transformation and eccentric tumor location",
      "D": "Spinal arteriovenous malformation with intramedullary hemorrhage and flow voids"
    },
    "answer": "B",
    "explanation": "A cavernous malformation of the spinal cord shows the classic appearance of mixed T1/T2 signal from blood products in varying stages of evolution (popcorn ball), with a complete peripheral hemosiderin ring of T2 hypointensity on SWI/GRE sequences. There is no enhancement and no associated syrinx typically. This differs from ependymoma (which enhances and has polar caps) and astrocytoma (which is eccentric and enhancing). The hemosiderin ring on SWI is the key distinguishing feature."
  },
  {
    "id": 250,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "A 30-year-old man sustains a motor vehicle accident. CT shows a unilateral C5 jumped facet with locked articular processes. The AO Spine classification for this injury is which morphological type?",
    "options": {
      "A": "AO Spine Type A compressive injury with anterior column involvement and endplate fracture",
      "B": "AO Spine Type B tension band injury with posterior ligamentous complex disruption",
      "C": "AO Spine Type C translational injury with complete displacement of spinal column elements",
      "D": "AO Spine Type A3 burst fracture with posterior wall retropulsion into the canal"
    },
    "answer": "C",
    "explanation": "A jumped (locked) facet represents complete disruption of the articular process relationship with translational displacement, classified as AO Spine Type C (translational injury with complete displacement). Type A injuries are compression/burst fractures with anterior column involvement. Type B injuries involve tension band failure with posterior ligamentous complex disruption but no translational displacement. A jumped facet involves both translation and rotation, the hallmark of Type C injury."
  },
  {
    "id": 251,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "Using the Thoracolumbar Injury Classification and Severity Score (TLICS), a patient has a burst fracture with no neurological deficit and intact posterior ligamentous complex. What is the TLICS score and recommended management?",
    "options": {
      "A": "TLICS score of 2 (burst fracture 2 points) recommending nonoperative management with bracing",
      "B": "TLICS score of 4 (burst fracture 2 points plus PLC intact 2 points) at the indeterminate threshold",
      "C": "TLICS score of 3 (burst 2, neuro intact 0, PLC intact 1) recommending nonoperative management",
      "D": "TLICS score of 6 (burst 2 points plus intact 4 points) recommending surgical stabilization"
    },
    "answer": "A",
    "explanation": "Under TLICS, injury morphology is scored (compression fracture 1, burst fracture 2, translational/rotational 3, distraction 4), neurological status (intact 0, nerve root 2, complete cord 2, incomplete cord 3), and PLC integrity (intact 0, suspected disruption 2, disrupted 3). A burst fracture with no neurological deficit and intact PLC scores 2+0+0=2, indicating nonoperative management. TLICS less than or equal to 3 is nonoperative, 4 is indeterminate, greater than or equal to 5 is operative."
  },
  {
    "id": 252,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "MRI of the cervical spine following hyperextension injury shows hemorrhage within the anterior epidural space at C5-C6 with cord compression but no fracture on CT. What structure is most likely the source of this epidural hematoma?",
    "options": {
      "A": "Posterior longitudinal ligament laceration from hyperextension causing venous plexus injury",
      "B": "Anterior venous plexus hemorrhage from rupture of the epidural venous plexus in hyperextension",
      "C": "Vertebral artery dissection causing arterial epidural hemorrhage at the posterior arch level",
      "D": "Central cord contusion with surface hemorrhage dissecting into the anterior epidural space"
    },
    "answer": "B",
    "explanation": "Anterior epidural hematoma following hyperextension injury most commonly results from rupture of the anterior internal vertebral venous plexus, which runs in the anterior epidural space adjacent to the posterior longitudinal ligament. Hyperextension compresses this plexus between the disc/posterior longitudinal ligament anteriorly and the cord posteriorly. Vertebral artery dissection causes pseudoaneurysm formation or subarachnoid hemorrhage rather than epidural hematoma."
  },
  {
    "id": 253,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "A child presents with quadriplegia following motor vehicle accident. CT cervical spine and radiographs are normal. MRI shows T2 hyperintensity within the central cervical cord at C2-C5 without any structural lesion. What is this condition called?",
    "options": {
      "A": "Central cord syndrome from hyperextension with underlying cervical spondylosis in adults",
      "B": "SCIWORA (Spinal Cord Injury Without Radiographic Abnormality) from ligamentous elastic recoil",
      "C": "Anterior cord syndrome from anterior spinal artery injury during hyperflexion mechanism",
      "D": "Epidural hematoma with delayed cord compression after normal initial imaging presentation"
    },
    "answer": "B",
    "explanation": "SCIWORA (Spinal Cord Injury Without Radiographic Abnormality) refers to spinal cord injury with normal plain radiographs and CT but abnormal MRI findings, occurring predominantly in children due to the greater elasticity of the pediatric spine allowing transient cord compression without bony injury. The pediatric spine can flex 2 inches before fracturing while the cord tolerates only 0.25 inches of stretch. MRI is essential in children following trauma with neurological deficits and normal radiographs."
  },
  {
    "id": 254,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "On MRI following acute spinal cord injury at C6, a 15 mm segment of T2 signal change is identified within the cord with central T1 hypointensity suggesting hemorrhage. What does the presence of intramedullary hemorrhage predict regarding neurological prognosis?",
    "options": {
      "A": "Intramedullary hemorrhage predicts complete recovery as it represents reactive hyperemia",
      "B": "Intramedullary hemorrhage predicts poor neurological recovery with low likelihood of improvement",
      "C": "Intramedullary hemorrhage is a benign finding that resolves over 6-8 weeks without sequelae",
      "D": "Intramedullary hemorrhage indicates incomplete injury with preserved motor recovery potential"
    },
    "answer": "B",
    "explanation": "Intramedullary hemorrhage (T1 hypointensity/T2 hypointensity on SWI indicating blood) on acute spinal cord injury MRI is a poor prognostic sign associated with low likelihood of meaningful neurological recovery. The length of T2 signal change also correlates inversely with prognosis (longer lesions = worse prognosis). Conversely, T2 signal abnormality without hemorrhage (cord edema alone) carries a better prognosis. These MRI prognostic markers are used in early patient counseling."
  },
  {
    "id": 255,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "CT demonstrates a type II odontoid fracture through the base of the dens in a 75-year-old woman after a low-energy fall. What is the primary concern driving management decisions for this fracture type?",
    "options": {
      "A": "High nonunion rate of Type II odontoid fractures especially in elderly patients with osteoporosis",
      "B": "Risk of vertebral artery injury from fracture line traversing the transverse foramen at C2",
      "C": "High rate of associated C1 ring fractures requiring combined C1-C2 instrumented fusion",
      "D": "High malunion rate causing chronic odontoid pain but low risk of delayed neurological injury"
    },
    "answer": "A",
    "explanation": "Type II odontoid fractures (through the base of the dens) have the highest nonunion rate of all odontoid fracture types, particularly in elderly patients with osteoporosis and displacement greater than 5 mm or angulation greater than 10 degrees. The watershed blood supply to the odontoid base explains the poor healing. This nonunion risk often drives the decision toward surgical stabilization (C1-C2 posterior fusion or odontoid screw) over external immobilization in elderly patients."
  },
  {
    "id": 256,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "MRI of the thoracolumbar junction following a flexion-distraction injury shows T2 hyperintensity through the entire posterior ligamentous complex at T12-L1 without vertebral body fracture. According to TLICS, what structure disruption is being assessed?",
    "options": {
      "A": "Anterior longitudinal ligament disruption at the ventral disc margin indicating Type A injury",
      "B": "Posterior ligamentous complex including the supraspinous ligament and interspinous ligament",
      "C": "Ligamentum flavum hypertrophy causing dynamic stenosis without acute ligamentous disruption",
      "D": "Anterior disc annular disruption with disc herniation into the spinal canal at T12-L1"
    },
    "answer": "B",
    "explanation": "The posterior ligamentous complex (PLC) in TLICS assessment includes the supraspinous ligament, interspinous ligament, ligamentum flavum, and facet joint capsules. T2 signal hyperintensity through these structures indicates disruption and scores 3 points in TLICS, significantly elevating the total score toward surgical recommendation. PLC disruption is the most critical finding in TLICS as it determines stability. Anterior column structures are separate and not included in PLC assessment."
  },
  {
    "id": 257,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "A 45-year-old cyclist sustains a fall with lumbar trauma. CT shows L1 vertebral body anterior height loss of 25% with intact posterior wall and no retropulsion. How is this classified under AO Spine morphological injury types?",
    "options": {
      "A": "AO Spine Type A1 wedge compression fracture with anterior column height loss and intact posterior wall",
      "B": "AO Spine Type A3 burst fracture with posterior wall involvement and canal compromise",
      "C": "AO Spine Type B1 tension band injury with monosegmental disruption of the posterior column",
      "D": "AO Spine Type A4 complete burst fracture with both endplate and posterior wall disruption"
    },
    "answer": "A",
    "explanation": "AO Spine Type A1 describes a wedge compression fracture with anterior column height loss but an intact posterior wall and no retropulsion into the canal. Type A3 is a burst fracture with one endplate plus posterior wall involvement. Type A4 is a complete burst fracture affecting both endplates and the posterior wall. Type B injuries involve tension band disruption. The key distinguishing feature between A1 and A3/A4 is the intact posterior vertebral body wall in A1."
  },
  {
    "id": 258,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 28,
    "question": "Following a high-speed motor vehicle collision, CT angiography is performed to screen for vertebral artery injury. Unilateral right V2 segment narrowing of 60% caliber reduction is identified without dissection flap. What is the Denver Grade for this injury?",
    "options": {
      "A": "Denver Grade I injury with luminal irregularity less than 25% vessel caliber reduction",
      "B": "Denver Grade II injury with luminal narrowing of 25% or more without intimal flap or dissection",
      "C": "Denver Grade III injury with pseudoaneurysm formation at the injury site requiring treatment",
      "D": "Denver Grade IV injury with vessel occlusion and absence of flow on CT angiography"
    },
    "answer": "B",
    "explanation": "The Denver grading system for blunt cerebrovascular injury classifies: Grade I as less than 25% stenosis with luminal irregularity; Grade II as 25% or greater stenosis without intimal flap; Grade III as pseudoaneurysm; Grade IV as occlusion; Grade V as vessel transection. A 60% caliber reduction without dissection flap or pseudoaneurysm represents Grade II injury. Grades I and II are typically managed with antiplatelet therapy, while Grade III may require endovascular treatment."
  },
  {
    "id": 259,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "MRI of the lumbar spine shows T2 hyperintensity and enhancement of the L4-L5 disc, adjacent vertebral endplates, and surrounding paraspinal soft tissue. Blood cultures are positive for Staphylococcus aureus. What is the primary route of infection in hematogenous spondylodiscitis?",
    "options": {
      "A": "Direct inoculation of disc space during lumbar puncture or discography procedure",
      "B": "Hematogenous seeding of the subchondral marrow via arterial supply from the endplate vessels",
      "C": "Contiguous spread from a psoas abscess eroding through the posterior disc annulus",
      "D": "Venous seeding via Batson plexus from a urinary tract infection to the lumbar disc"
    },
    "answer": "B",
    "explanation": "Hematogenous spondylodiscitis begins with bacterial seeding of the subchondral marrow via the abundant arterial supply to the vertebral endplates, not the disc itself (which is avascular in adults). The infection spreads through the endplate to involve the disc secondarily. This endplate-first pattern helps distinguish infectious spondylodiscitis from other disc-endplate pathologies. While Batson plexus seeding is possible, arterial hematogenous spread to the endplate vascularity is the primary mechanism."
  },
  {
    "id": 260,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "MRI of the thoracic spine shows an epidural fluid collection at T8-T10 with peripheral rim enhancement and associated T2 signal change in the adjacent spinal cord. The patient is febrile with back pain. What is the most critical next step?",
    "options": {
      "A": "CT-guided percutaneous drainage of the epidural collection for culture and sensitivity",
      "B": "Urgent surgical decompression or CT-guided drainage given cord compression with myelopathy",
      "C": "MRI-guided biopsy of the adjacent vertebral endplate to confirm the causative organism",
      "D": "Empirical antibiotics for 6 weeks with repeat MRI at 4 weeks to reassess collection size"
    },
    "answer": "B",
    "explanation": "Spinal epidural abscess with cord compression and myelopathy (T2 cord signal change) is a surgical emergency requiring urgent decompression. Delay in treatment results in irreversible cord injury. The combination of epidural rim-enhancing collection, cord signal change, fever, and back pain mandates emergent surgical or interventional drainage. Antibiotics alone are insufficient when neurological compromise is present. CT-guided drainage may be appropriate for non-compressive abscesses in poor surgical candidates."
  },
  {
    "id": 261,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "A patient with known tuberculosis develops back pain. MRI shows vertebral body destruction predominantly involving the anterior elements at T7-T9 with a large posterior paraspinal soft tissue mass that tracks inferiorly along the psoas sheath. What classic finding distinguishes spinal tuberculosis from pyogenic spondylodiscitis?",
    "options": {
      "A": "Involvement of multiple non-contiguous vertebral levels with skipped lesions is typical of TB",
      "B": "Relative disc sparing with anterior column destruction and large paraspinal abscess in TB",
      "C": "Posterior element involvement including pedicles and spinous processes seen exclusively in TB",
      "D": "Enhancement of the spinal cord with myelitis more common in TB than pyogenic infection"
    },
    "answer": "B",
    "explanation": "Spinal tuberculosis (Pott disease) classically shows relative disc sparing compared to pyogenic spondylodiscitis, because Mycobacterium tuberculosis lacks the proteolytic enzymes that pyogenic organisms use to rapidly destroy the disc. TB preferentially destroys the anterior vertebral body and forms large paraspinal abscesses that track along fascial planes (psoas abscess). Disc destruction is a later finding in TB. Non-contiguous lesions can occur in TB but are not pathognomonic."
  },
  {
    "id": 262,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "A 38-year-old woman presents with subacute thoracic myelopathy. MRI shows longitudinally extensive T2 hyperintensity from T4-T9 with central enhancement in a lollipop or candlestick pattern. CSF shows elevated protein and lymphocytosis. What diagnosis should be primarily considered?",
    "options": {
      "A": "Neuromyelitis optica spectrum disorder with AQP4-positive longitudinally extensive myelitis",
      "B": "Spinal sarcoidosis with characteristic central canal leptomeningeal enhancement pattern",
      "C": "Infectious myelitis from herpes simplex virus type 2 with posterior cord predilection",
      "D": "Multiple sclerosis with atypically long cord lesion at presentation in a young woman"
    },
    "answer": "B",
    "explanation": "Spinal sarcoidosis produces a characteristic MRI pattern of central canal enhancement (lollipop or candlestick sign) representing perivenular leptomeningeal granulomatous infiltration extending into the central cord. The enhancement is centrally located and often associated with longitudinally extensive T2 signal change. This pattern, combined with CSF pleocytosis and elevated protein, is characteristic of neurosarcoidosis. NMOSD shows peripheral cord enhancement. HSV-2 myelitis has dorsal/posterior cord predilection."
  },
  {
    "id": 263,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "MRI shows T2 hyperintensity and cord expansion at C2-C4 with leptomeningeal enhancement following a tick bite in a patient from New England. The most likely pathogen is Borrelia burgdorferi. What is the syndrome name for this CNS manifestation of Lyme disease?",
    "options": {
      "A": "Lyme encephalopathy with diffuse white matter involvement and cognitive dysfunction",
      "B": "Lyme neuroborreliosis or Bannwarth syndrome with radiculopathy and meningitis features",
      "C": "Lyme myelitis or Lyme meningomyelitis with cord signal change and leptomeningeal enhancement",
      "D": "Post-Lyme syndrome with chronic fatigue and no imaging abnormality on MRI studies"
    },
    "answer": "C",
    "explanation": "Lyme meningomyelitis is a rare but recognized manifestation of CNS Lyme disease (neuroborreliosis), presenting with cord T2 signal abnormality and leptomeningeal enhancement following tick bite exposure in endemic areas. The combination of geographic exposure history, tick bite, and cord signal change with leptomeningeal enhancement should raise this diagnosis. Bannwarth syndrome specifically refers to the painful meningoradiculitis of Lyme disease with radicular pain. Post-Lyme syndrome has no MRI abnormality."
  },
  {
    "id": 264,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "On MRI, the characteristic imaging sign of pyogenic spondylodiscitis compared to Modic Type I endplate change is the presence of which finding that helps confirm infection?",
    "options": {
      "A": "T2 hyperintensity within the disc itself combined with loss of the intranuclear cleft",
      "B": "Paraspinal and epidural soft tissue enhancement with involvement of the disc space",
      "C": "Vertebral endplate irregularity and subchondral T1 hypointensity on non-contrast imaging",
      "D": "Posterior longitudinal ligament enhancement indicating spread along ligamentous planes"
    },
    "answer": "B",
    "explanation": "Paraspinal and epidural soft tissue phlegmon or abscess with enhancement, combined with disc signal abnormality and endplate changes, strongly favors infectious spondylodiscitis over Modic Type I degeneration. Modic Type I changes show endplate edema but no paraspinal enhancement, no phlegmon, and no epidural involvement. The presence of paraspinal/epidural soft tissue involvement with enhancement is the key discriminating finding, as degenerative changes do not cause extradiscal spread."
  },
  {
    "id": 265,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "A 55-year-old diabetic patient presents with cervical spine pain and fever. MRI shows a retropharyngeal abscess extending from C1 to C4 with prevertebral muscle edema but no vertebral body or disc involvement. What is the most common bacterial pathogen in this setting?",
    "options": {
      "A": "Mycobacterium tuberculosis from reactivation in an immunocompromised diabetic patient",
      "B": "Staphylococcus aureus from hematogenous seeding in a diabetic with skin infection source",
      "C": "Streptococcal species from pharyngeal source spreading to the retropharyngeal space",
      "D": "Polymicrobial anaerobic infection from dental source spreading along fascial planes"
    },
    "answer": "C",
    "explanation": "Retropharyngeal abscess in adults most commonly originates from pharyngeal infections (pharyngitis, tonsillitis, dental infections), and Streptococcal species are among the most common pathogens, along with S. aureus and mixed oral flora. The absence of disc/vertebral body involvement indicates this is a retropharyngeal space abscess rather than discitis-associated epidural extension. Diabetic patients are susceptible to S. aureus but the retropharyngeal location points more toward pharyngeal streptococcal origin."
  },
  {
    "id": 266,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "MRI of the lumbar spine shows enhancement of multiple lumbar nerve roots with clumping and thickening of the cauda equina roots in a patient with known carcinomatous meningitis. This enhancement pattern on post-gadolinium T1 images is most consistent with which diagnosis?",
    "options": {
      "A": "Leptomeningeal carcinomatosis with diffuse pial enhancement coating the nerve roots",
      "B": "Cytomegalovirus radiculomyelitis with nerve root enhancement in immunocompromised patients",
      "C": "Arachnoiditis from prior intrathecal chemotherapy or myelographic contrast administration",
      "D": "Guillain-Barre syndrome with anterior nerve root enhancement from immune-mediated demyelination"
    },
    "answer": "A",
    "explanation": "Leptomeningeal carcinomatosis produces pial enhancement coating and thickening of nerve roots within the thecal sac, creating the characteristic clumped and matted nerve root appearance on post-gadolinium T1 images. In the setting of known malignancy, this is the most likely diagnosis. CMV radiculomyelitis also shows nerve root enhancement but occurs in severely immunocompromised patients. Arachnoiditis shows clumped roots but typically without enhancement. GBS shows anterior root enhancement predominantly."
  },
  {
    "id": 267,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 29,
    "question": "A patient presents with acute transverse myelitis. MRI shows T2 hyperintensity spanning 4 vertebral segments with central involvement and no parenchymal enhancement. AQP4 and MOG antibodies are negative and MS workup is unremarkable. What is this entity called?",
    "options": {
      "A": "Idiopathic acute transverse myelitis meeting criteria for a primary inflammatory myelitis",
      "B": "Clinically isolated syndrome representing the first demyelinating event of future MS disease",
      "C": "Spinal cord infarction from anterior spinal artery occlusion with longitudinal cord signal",
      "D": "Radiation myelopathy from prior unrecognized thoracic radiation field treatment"
    },
    "answer": "A",
    "explanation": "When acute transverse myelitis is longitudinally extensive (>3 segments), seronegative for AQP4 and MOG antibodies, and MS workup is unremarkable, the diagnosis is idiopathic acute transverse myelitis (idiopathic ATM) meeting the Transverse Myelitis Consortium Working Group criteria. This is a primary inflammatory myelitis without an identifiable autoimmune etiology. Clinically isolated syndrome CIS is a shorter lesion associated with MS risk. Cord infarction has a different clinical and imaging pattern."
  },
  {
    "id": 268,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "MRI of the thoracic spine shows prominent T2 flow voids along the dorsal cord surface from T4 to T10 with intramedullary T2 hyperintensity and cord expansion. Spinal angiography shows a single draining vein with arteriovenous shunting at T7. What is the diagnosis?",
    "options": {
      "A": "Spinal cord arteriovenous malformation with multiple feeding arteries and draining veins",
      "B": "Spinal dural arteriovenous fistula with single dural fistula point and retrograde venous drainage",
      "C": "Spinal epidural arteriovenous fistula from paravertebral arterial connection to epidural veins",
      "D": "Spinal perimedullary arteriovenous fistula on the cord surface with direct arteriovenous shunting"
    },
    "answer": "B",
    "explanation": "Spinal dural AVF is the most common spinal vascular malformation in adults, characterized by a single arteriovenous fistula point within the dura mater at a nerve root sleeve, causing retrograde arterialization of the coronal venous plexus. The flow voids along the dorsal cord surface represent engorged arterialized veins, and cord edema results from venous hypertension impairing cord perfusion. Spinal cord AVMs have multiple feeding arteries. Perimedullary fistulas are on the cord surface but have different angiographic patterns."
  },
  {
    "id": 269,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "The artery of Adamkiewicz is the dominant medullary artery supplying the anterior spinal artery to the thoracolumbar cord. At what spinal level does it most commonly arise and from which side?",
    "options": {
      "A": "T9-T12 on the left side in approximately 75% of patients, arising from a left intercostal artery",
      "B": "T5-T8 on the right side in the majority of patients, arising from a right intercostal artery",
      "C": "L1-L2 on the left side from the lumbar artery supplying the conus medullaris directly",
      "D": "T4-T6 bilaterally from bilateral intercostal arteries in most anatomical variations"
    },
    "answer": "A",
    "explanation": "The artery of Adamkiewicz (great anterior radiculomedullary artery) most commonly arises between T9 and T12 on the left side in approximately 75% of patients, typically from a left intercostal or subcostal artery. It has a characteristic hairpin turn on spinal angiography. Knowledge of its origin is critical for aortic surgery planning, as inadvertent occlusion causes anterior spinal artery syndrome with paraplegia. CT angiography can identify it preoperatively in most cases."
  },
  {
    "id": 270,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "A patient presents with acute onset of back pain followed by paraplegia after endovascular aortic aneurysm repair. MRI shows T2 signal change in the thoracolumbar cord. What is the imaging pattern on axial T2 most consistent with anterior spinal artery territory infarction?",
    "options": {
      "A": "Posterior column T2 hyperintensity from watershed zone ischemia between anterior and posterior territories",
      "B": "Bilateral anterior horn cell T2 hyperintensity (owl eye sign) with sparing of posterior columns",
      "C": "Diffuse holocord T2 hyperintensity from complete anterior and posterior spinal artery occlusion",
      "D": "Unilateral hemicord T2 signal change from Brown-Sequard anterior spinal artery hemiterritory"
    },
    "answer": "B",
    "explanation": "Anterior spinal artery territory infarction characteristically produces the owl eye sign on axial T2 MRI, with bilateral symmetric T2 hyperintensity in the anterior horn cells (central gray matter) and the anterior white matter columns, while sparing the posterior columns supplied by the paired posterior spinal arteries. This produces the clinical anterior cord syndrome: motor paralysis and loss of pain/temperature with preserved dorsal column function. The pattern reflects the vascular territory of the anterior spinal artery."
  },
  {
    "id": 271,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "Spinal angiography demonstrates a small enhancing nodule at C7 on MRI with a large associated syrinx extending from C2 to T4. The nodule has intense enhancement and surrounds a feeding artery with a dilated draining vein. What is the diagnosis?",
    "options": {
      "A": "Spinal cord ependymoma with central canal origin and extensive associated syringomyelia",
      "B": "Spinal cord hemangioblastoma with mural nodule and extensive peritumoral syrinx formation",
      "C": "Spinal cord cavernous malformation with hemosiderin rim and associated cord edema",
      "D": "Spinal dural AVF causing cord venous congestion and secondary syringomyelia formation"
    },
    "answer": "B",
    "explanation": "Spinal cord hemangioblastoma is characterized by an intensely enhancing mural nodule with an extensive associated syrinx (cyst often much larger than the nodule) due to protein secretion and osmotic fluid accumulation. It is the classic mural nodule plus large cyst lesion of the spinal cord. It may be sporadic or associated with von Hippel-Lindau syndrome. The intense nodule enhancement with surrounding dilated vessels on angiography is pathognomonic. Ependymoma has a different morphology without the large disproportionate syrinx."
  },
  {
    "id": 272,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "On MRI, a spinal cavernous malformation demonstrates the classic appearance described as a popcorn ball lesion. What SWI (susceptibility-weighted imaging) finding is most characteristic of a spinal cavernous malformation?",
    "options": {
      "A": "Multiple punctate flow voids scattered throughout the cord from nidus vessels of a spinal AVM",
      "B": "Complete peripheral hemosiderin ring appearing as SWI hypointensity surrounding the lesion",
      "C": "Prominent SWI signal voids along the cord surface from arterialized veins of a spinal dural AVF",
      "D": "SWI hyperintensity within the lesion from methemoglobin in a subacute hemorrhage pattern"
    },
    "answer": "B",
    "explanation": "Spinal cavernous malformations are characterized on SWI by a complete peripheral hemosiderin ring of low signal surrounding the mixed-signal lesion, reflecting hemosiderin deposition from prior repeated microhemorrhages. This complete blooming ring distinguishes cavernous malformations from other hemorrhagic lesions. Ependymoma polar caps are incomplete rings. Spinal dural AVF shows surface flow voids on SWI. AVM nidus vessels are different from the complete peripheral ring pattern."
  },
  {
    "id": 273,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "A patient with von Hippel-Lindau disease has multiple spinal hemangioblastomas. What percentage of spinal hemangioblastomas are associated with VHL disease?",
    "options": {
      "A": "Less than 5% of spinal hemangioblastomas are associated with VHL with most being sporadic",
      "B": "Approximately 25-30% of spinal hemangioblastomas are associated with VHL syndrome",
      "C": "Greater than 80% of spinal hemangioblastomas occur in patients with VHL gene mutation",
      "D": "Exactly 50% of spinal hemangioblastomas are VHL-associated based on genetic studies"
    },
    "answer": "B",
    "explanation": "Approximately 25-30% of spinal hemangioblastomas are associated with VHL disease, while the majority are sporadic. However, multiple or bilateral hemangioblastomas strongly suggest VHL syndrome. VHL-associated hemangioblastomas tend to occur at younger ages and are multiple (serial surveillance imaging is required). Conversely, approximately 80% of cerebellar hemangioblastomas in young patients are VHL-associated. The VHL connection is less dominant for spinal cord lesions compared to cerebellar locations."
  },
  {
    "id": 274,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "MRI shows a large intradural extramedullary vascular mass in the lower thoracic spine with multiple internal flow voids and significant cord displacement. Spinal angiography shows a nidus with multiple feeding arteries from bilateral intercostal arteries. What is the most likely diagnosis?",
    "options": {
      "A": "Spinal dural AVF with a single fistula point causing intradural vascular engorgement",
      "B": "Intradural spinal arteriovenous malformation with complex nidus and multiple feeding arteries",
      "C": "Spinal epidural AVM with intradural extension through the neural foramen bilaterally",
      "D": "Spinal cord cavernous malformation with exophytic component and surrounding flow voids"
    },
    "answer": "B",
    "explanation": "An intradural spinal AVM (glomus type or juvenile type) has a true nidus within the spinal cord or on the pial surface with multiple feeding arteries from the anterior and/or posterior spinal arteries and multiple draining veins. This differs from dural AVF (single fistula point, no true nidus) and from epidural AVMs. The complex nidus with bilateral intercostal feeding arteries and cord displacement indicates a true AVM rather than a fistulous malformation."
  },
  {
    "id": 275,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "A 60-year-old man presents with slowly progressive paraparesis over 6 months with dilated veins on the dorsal cord surface on MRI. Foix-Alajouanine syndrome is suspected. What pathological mechanism causes the progressive myelopathy in spinal dural AVF?",
    "options": {
      "A": "Direct mass effect from enlarged arterialized veins compressing the cord parenchyma directly",
      "B": "Venous hypertension causing congestive myelopathy with impaired cord venous drainage",
      "C": "Repeated microhemorrhages from the arterialized vein wall into the subarachnoid space",
      "D": "Arterial steal phenomenon from the fistula diverting blood flow away from the cord"
    },
    "answer": "B",
    "explanation": "Foix-Alajouanine syndrome (subacute necrotic myelopathy) results from venous hypertension caused by arterialization of the coronal venous plexus in spinal dural AVF. The arterialized veins raise venous pressure, which impairs normal venous drainage of the cord, leading to venous congestion, cord edema, progressive ischemia, and eventually cord necrosis if untreated. The mechanism is venous hypertension rather than direct compression, steal, or hemorrhage. Surgical or endovascular treatment of the fistula can arrest or reverse the myelopathy."
  },
  {
    "id": 276,
    "domain": "Spine and Spinal Cord Imaging",
    "chapter": 30,
    "question": "On MRI, a patient with suspected fibrocartilaginous embolism (FCE) presents with acute paraplegia after a Valsalva maneuver. The MRI appearance is identical to anterior spinal artery infarction. What clinical feature best distinguishes FCE from thrombotic ASA occlusion?",
    "options": {
      "A": "FCE occurs exclusively in elderly patients with atherosclerosis and aortic aneurysm disease",
      "B": "FCE affects young healthy individuals with onset during exercise or Valsalva with transient pain then neurological deficit",
      "C": "FCE is associated with coagulopathy and elevated D-dimer from fibrocartilaginous embolic material",
      "D": "FCE produces enhancement of the affected cord segment within 24 hours unlike thrombotic infarction"
    },
    "answer": "B",
    "explanation": "Fibrocartilaginous embolism characteristically occurs in young healthy individuals during strenuous activity or Valsalva maneuver, with a biphasic presentation: brief intense pain at onset (disc material entering the vascular system) followed by painless progressive neurological deficit. This pattern in a young patient without vascular risk factors helps distinguish FCE from thrombotic ASA occlusion, which occurs in older patients with atherosclerosis. MRI shows the owl eye pattern identical to ASA infarction, making clinical history critical."
  },
  {
    "id": 277,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "MR spectroscopy of a ring-enhancing brain lesion shows elevated choline, reduced NAA, and a large lipid-lactate peak at 1.3 ppm. What diagnosis is most supported by this spectroscopic profile?",
    "options": {
      "A": "High-grade glioma with elevated choline from membrane turnover and reduced NAA from neuronal loss",
      "B": "Brain abscess with large lipid-lactate peak from anaerobic metabolism and amino acid peaks",
      "C": "Brain metastasis with elevated choline and necrotic core producing lipid-lactate signature",
      "D": "Tumefactive MS plaque with elevated choline from active demyelination and preserved NAA"
    },
    "answer": "B",
    "explanation": "Brain abscess has a characteristic MRS profile including a dominant lipid-lactate peak at 1.3 ppm (from anaerobic glycolysis and cellular necrosis), elevated succinate at 2.4 ppm, and amino acid peaks (alanine, valine, leucine, isoleucine) reflecting proteinaceous debris from bacterial metabolism. High-grade glioma and metastases show elevated choline but less prominent lipid-lactate peaks. Tumefactive MS shows elevated choline and reduced NAA with less prominent lipid. The large lipid-lactate with amino acid peaks specifically favors abscess."
  },
  {
    "id": 278,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "DSC (dynamic susceptibility contrast) perfusion MRI shows elevated relative cerebral blood volume (rCBV) in the non-enhancing T2/FLAIR abnormality surrounding a glioblastoma resection cavity at 3-month follow-up. What does this finding indicate?",
    "options": {
      "A": "Radiation necrosis with increased rCBV from blood-brain barrier breakdown and vascular injury",
      "B": "Pseudoprogression from treatment effect with elevated rCBV from reactive inflammation",
      "C": "Tumor infiltration with elevated rCBV indicating increased neovascularization in tumor recurrence",
      "D": "Treatment response with elevated rCBV from reperfusion after effective temozolomide therapy"
    },
    "answer": "C",
    "explanation": "Elevated rCBV in the T2/FLAIR abnormality surrounding a resection cavity on follow-up DSC perfusion indicates tumor recurrence with neovascularization. Tumor tissue has elevated rCBV (typically rCBV ratio greater than 2.6 compared to normal white matter) due to neoangiogenesis. Radiation necrosis typically shows low or normal rCBV due to devascularization. Pseudoprogression also typically shows lower rCBV. Elevated rCBV in the non-enhancing region is a strong indicator of infiltrating tumor beyond the contrast-enhancing margin."
  },
  {
    "id": 279,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "DTI tractography of the corticospinal tract shows displacement of the tract laterally around a right hemisphere mass lesion without interruption of fiber integrity. What does this finding indicate regarding the relationship of the mass to the corticospinal tract?",
    "options": {
      "A": "Infiltration of the corticospinal tract by tumor with disrupted fiber integrity and fractional anisotropy",
      "B": "Displacement of an intact corticospinal tract by the mass indicating non-infiltrative relationship",
      "C": "Complete tract disruption above the mass from chronic Wallerian degeneration of motor fibers",
      "D": "Normal variant tract course without pathological relationship to the identified mass lesion"
    },
    "answer": "B",
    "explanation": "DTI tractography showing displacement (deviation) of the corticospinal tract without interruption or reduced fractional anisotropy indicates that the tract is being pushed aside by the mass but remains intact and non-infiltrated. This is characteristic of meningiomas and other extra-axial masses. Infiltrating tumors (gliomas) show disrupted, displaced, and reduced FA fibers. Tract displacement without infiltration is a positive prognostic sign for motor preservation during resection and for surgical planning."
  },
  {
    "id": 280,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "MR spectroscopy of a brain mass in a 45-year-old shows a prominent myoinositol peak at 3.56 ppm and elevated choline with moderately reduced NAA. A large 2-hydroxyglutarate peak is detected at 2.25 ppm. What does this spectroscopic finding indicate?",
    "options": {
      "A": "IDH mutation in a lower-grade glioma producing 2-hydroxyglutarate as an oncometabolite",
      "B": "Radiation necrosis with elevated myoinositol from glial scar formation and membrane breakdown",
      "C": "Brain metastasis with glutamate accumulation from increased excitatory amino acid metabolism",
      "D": "MELAS syndrome with elevated lactate at 2.25 ppm from mitochondrial respiratory failure"
    },
    "answer": "A",
    "explanation": "2-Hydroxyglutarate (2HG) is an oncometabolite produced by IDH-mutant gliomas (IDH1/IDH2 mutations) that can be detected by in vivo MR spectroscopy at approximately 2.25 ppm. The presence of 2HG on MRS is highly specific for IDH mutation and is a non-invasive biomarker for IDH-mutant lower-grade gliomas. This has significant implications for tumor classification, prognosis, and treatment planning under the WHO 2021 CNS tumor classification. Lactate appears at 1.3 ppm, not 2.25 ppm."
  },
  {
    "id": 281,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "Arterial spin labeling (ASL) perfusion MRI is performed without contrast injection. What is the physical principle underlying ASL perfusion measurement?",
    "options": {
      "A": "Dynamic susceptibility of gadolinium contrast changing T2* signal during bolus first pass",
      "B": "Radiofrequency labeling of inflowing arterial blood water protons as endogenous tracer",
      "C": "Dynamic contrast enhancement of T1 signal from gadolinium accumulation in brain parenchyma",
      "D": "Diffusion restriction of arterial blood water as it crosses the blood-brain barrier into brain"
    },
    "answer": "B",
    "explanation": "Arterial spin labeling uses radiofrequency pulses to magnetically label (invert) water protons in inflowing arterial blood proximal to the imaging volume, using these labeled protons as an endogenous, non-contrast perfusion tracer. The labeled blood flows into the tissue and the difference in signal between labeled and control (unlabeled) acquisitions quantifies cerebral blood flow. ASL is particularly valuable in pediatric patients, patients with gadolinium allergy, and for repeated imaging, as no exogenous contrast agent is required."
  },
  {
    "id": 282,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "On DTI, fractional anisotropy (FA) quantifies white matter tract integrity. In normal white matter, FA values typically range between 0.3 and 0.8. What does an FA value approaching 0 in a white matter region indicate?",
    "options": {
      "A": "Highly organized parallel fiber arrangement with strongly directional water diffusion",
      "B": "Isotropic diffusion with equal water movement in all directions indicating tissue disruption",
      "C": "Maximum diffusion restriction from cytotoxic edema in acute ischemic white matter injury",
      "D": "Normal crossing fiber region where multiple tract orientations cancel anisotropy artificially"
    },
    "answer": "B",
    "explanation": "FA approaching 0 indicates isotropic diffusion where water molecules move equally in all directions, reflecting loss of organized fiber structure and tract disintegration. This is seen in Wallerian degeneration, white matter injury, demyelination, or edema disrupting fiber organization. Normal FA of 0.3-0.8 reflects anisotropic diffusion along organized fiber bundles. Crossing fiber regions can reduce apparent FA but this is a methodological limitation. Cytotoxic edema reduces ADC but FA is a different diffusion measure."
  },
  {
    "id": 283,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "MRS of a brainstem mass shows a very prominent NAA peak, mildly elevated choline, and a doublet peak at 1.3 ppm that inverts on long TE echo time sequences. What does the doublet that inverts on TE 135-144 ms indicate?",
    "options": {
      "A": "Lipid from cellular necrosis within a high-grade tumor or metastasis in the brainstem",
      "B": "Lactate doublet peak from anaerobic glycolysis indicating tissue hypoxia or ischemia",
      "C": "Mobile lipid peak from breakdown of myelin in active demyelinating plaque in the brainstem",
      "D": "Creatine doublet peak from energy metabolism that is stable across different echo times"
    },
    "answer": "B",
    "explanation": "Lactate appears as a doublet peak at 1.3 ppm and characteristically inverts (points downward) at TE 135-144 ms due to J-coupling effects, which distinguishes it from lipid (which does not invert at these echo times). Lactate elevation indicates anaerobic glycolysis from tissue hypoxia, ischemia, high metabolic demand of tumor, or necrosis. This TE-dependent inversion behavior is the key feature to distinguish lactate from lipid both appearing at 1.3 ppm on short TE sequences."
  },
  {
    "id": 284,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "DCE (dynamic contrast-enhanced) perfusion MRI measures Ktrans, which represents which physiological parameter in brain tumor imaging?",
    "options": {
      "A": "Relative cerebral blood volume normalized to contralateral normal white matter reference region",
      "B": "Transfer constant of gadolinium from plasma to extravascular extracellular space reflecting BBB permeability",
      "C": "Cerebral blood flow calculated from the area under the concentration-time curve in DSC perfusion",
      "D": "Mean transit time of contrast through the capillary bed normalized to cerebral blood volume"
    },
    "answer": "B",
    "explanation": "Ktrans (volume transfer constant) in DCE perfusion MRI represents the rate of gadolinium contrast transfer from the intravascular plasma compartment to the extravascular extracellular space (EES), which is a measure of blood-brain barrier permeability and microvascular surface area. Elevated Ktrans indicates increased BBB permeability characteristic of high-grade gliomas and metastases. This differs from DSC perfusion parameters (rCBV, rCBF, MTT) which measure hemodynamics through susceptibility changes during first-pass contrast."
  },
  {
    "id": 285,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "Functional MRI (fMRI) BOLD signal is used for presurgical motor cortex mapping. The BOLD signal change reflects which physiological mechanism?",
    "options": {
      "A": "Direct measurement of neuronal electrical activity using blood water as a proxy signal",
      "B": "Relative change in oxyhemoglobin to deoxyhemoglobin ratio from neurovascular coupling",
      "C": "Direct measurement of cerebral blood flow change using radiofrequency labeled water protons",
      "D": "Perfusion changes measured by gadolinium T1 shortening during neural activation tasks"
    },
    "answer": "B",
    "explanation": "BOLD (blood oxygen level dependent) fMRI measures the change in the ratio of oxyhemoglobin to deoxyhemoglobin via the neurovascular coupling response. Neural activation increases local metabolic demand, triggering vasodilation that oversupplies oxygen relative to demand, decreasing the paramagnetic deoxyhemoglobin and increasing T2* signal. BOLD indirectly reflects neural activity through this hemodynamic response. It does not directly measure neuronal electrical activity or use contrast agents. ASL measures CBF directly."
  },
  {
    "id": 286,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "An AI-based deep learning algorithm is used to automatically segment the T2/FLAIR hyperintensity volume in a patient with glioblastoma on serial follow-up MRIs. Which limitation of AI-based volumetric segmentation is most important for clinical interpretation?",
    "options": {
      "A": "AI segmentation requires manual correction for scan parameter variations between different MRI vendors",
      "B": "AI algorithms may misclassify non-tumor T2/FLAIR signal from treatment effect or edema as tumor",
      "C": "AI segmentation cannot distinguish between T2/FLAIR signal and gadolinium-enhancing tumor",
      "D": "AI-based segmentation is only validated for initial diagnosis and not for follow-up monitoring"
    },
    "answer": "B",
    "explanation": "A critical limitation of AI-based T2/FLAIR segmentation in glioblastoma follow-up is the inability to reliably distinguish between tumor recurrence and treatment-related changes (pseudoprogression, radiation necrosis, treatment-induced edema), all of which produce T2/FLAIR hyperintensity. AI algorithms trained on pre-treatment data may overestimate tumor volume by including treatment effect. This requires radiologist review with clinical context, and advanced techniques (perfusion, spectroscopy) for characterization. Manual correction for scanner variations is a technical but less clinically critical limitation."
  },
  {
    "id": 287,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 31,
    "question": "MR spectroscopy shows the following metabolite ratio in a supratentorial mass: Cho/NAA ratio of 3.8 and Cho/Cr ratio of 2.6. What do these ratios suggest regarding tumor biology?",
    "options": {
      "A": "Low-grade glioma with mildly elevated choline from slow cell membrane proliferation rate",
      "B": "High-grade glioma or aggressive tumor with markedly elevated choline from rapid membrane turnover",
      "C": "Demyelinating lesion with elevated choline from myelin breakdown products in active MS plaque",
      "D": "Normal brain with a Cho/NAA ratio of 3.8 within the accepted normal range for brain tissue"
    },
    "answer": "B",
    "explanation": "A Cho/NAA ratio of 3.8 and Cho/Cr ratio of 2.6 indicate markedly elevated choline relative to NAA and creatine, reflecting high cellular membrane turnover and proliferation characteristic of high-grade glioma or metastasis. Normal Cho/NAA is approximately 0.7-0.8. Cho/NAA above 2.5-3 is strongly associated with high-grade malignancy. Low-grade gliomas show mildly elevated Cho/NAA (1.0-2.0). Active MS plaques show mildly elevated choline but not to this degree, and NAA is less severely reduced."
  },
  {
    "id": 288,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "The ABR Core Exam tests radiology residents on structured reporting. A report on a brain MRI for headache workup uses the ACR Radiology Reporting Initiative template. Which section of a structured report contains the clinical indication and pertinent history provided by the ordering clinician?",
    "options": {
      "A": "Impression section containing the final diagnosis and actionable recommendations for management",
      "B": "Technique section describing the imaging parameters and sequences acquired during the study",
      "C": "Clinical indication section documenting the reason for examination and relevant clinical history",
      "D": "Comparison section listing prior studies used for longitudinal assessment of disease change"
    },
    "answer": "C",
    "explanation": "ACR structured reporting templates include distinct sections: clinical indication (reason for exam and pertinent history), technique (sequences, parameters, contrast), findings (systematic description of imaging abnormalities), and impression (synthesis, diagnoses, recommendations). The clinical indication section specifically documents why the study was ordered and relevant history, which is critical for appropriate interpretation and medicolegal documentation. The impression is the final synthesis section. Technique details go in the technique section."
  },
  {
    "id": 289,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "An ABR exam question asks about the radiological differential diagnosis for a solitary ring-enhancing brain lesion in an immunocompetent adult. Which diagnosis should be listed first in the differential given the highest incidence in this population?",
    "options": {
      "A": "Toxoplasma gondii abscess as the most common ring-enhancing lesion in immunocompetent adults",
      "B": "Brain metastasis as the most common ring-enhancing brain lesion in adults over 40 years old",
      "C": "High-grade glioma as the most common primary brain tumor producing ring enhancement",
      "D": "Brain abscess from bacterial infection as the most common treatable ring-enhancing lesion"
    },
    "answer": "B",
    "explanation": "In immunocompetent adults over 40, brain metastasis is the most common cause of a solitary ring-enhancing brain lesion, particularly from primary lung, breast, colorectal, renal cell, or melanoma. High-grade glioma (GBM) is the second most common. Brain abscess and toxoplasma occur but are less common in immunocompetent patients. The high incidence of systemic cancer in this demographic makes metastasis the leading diagnosis that must be excluded first, requiring systemic oncologic workup."
  },
  {
    "id": 290,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "During ABR exam preparation, a resident reviews ACR Appropriateness Criteria for imaging of back pain. For a patient with uncomplicated acute low back pain of less than 6 weeks duration and no red flags, what is the appropriate initial imaging recommendation?",
    "options": {
      "A": "Immediate MRI lumbar spine to assess for disc herniation and nerve root compression",
      "B": "No imaging initially with clinical management; imaging reserved for red flags or failure to improve",
      "C": "CT lumbar spine without contrast as the initial low-radiation imaging study for acute back pain",
      "D": "Plain radiographs of the lumbar spine as initial screening in all patients with acute back pain"
    },
    "answer": "B",
    "explanation": "ACR Appropriateness Criteria for uncomplicated acute low back pain without red flags (no fever, no weight loss, no prior malignancy, no trauma, no bowel/bladder dysfunction, no progressive neurological deficit) recommends no imaging for the first 4-6 weeks, as the majority of acute low back pain resolves with conservative management. Early imaging has not been shown to improve outcomes and may lead to unnecessary interventions. Red flags necessitate immediate imaging evaluation."
  },
  {
    "id": 291,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "A structured radiology report uses the Fleischner Society guidelines for follow-up of an incidentally detected lung nodule. By analogy, for an incidentally detected unruptured brain aneurysm measuring 4 mm, which imaging modality and follow-up interval is generally recommended by neurovascular society guidelines?",
    "options": {
      "A": "Annual MRA brain for 5 years then every 5 years given low rupture risk for small aneurysms",
      "B": "Immediate conventional digital subtraction angiography for definitive characterization and treatment",
      "C": "CT angiography head at 6 months then annual follow-up given faster acquisition than MRA",
      "D": "No follow-up imaging required for aneurysms under 5 mm as rupture risk is negligible annually"
    },
    "answer": "A",
    "explanation": "For incidentally detected unruptured intracranial aneurysms less than 7 mm in low-risk locations, current neurovascular guidelines recommend surveillance MRA (or CTA) at 6-12 months initially, then annually for a period, then extending intervals if stable. Annual MRA for 5 years then every 5 years is a commonly cited approach for small stable aneurysms. DSA is reserved for treatment planning or equivocal cases. Aneurysms below 5-7 mm in low-risk locations have low annual rupture risk but surveillance is still recommended."
  },
  {
    "id": 292,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "An ABR certifying exam question asks about the RADS (Reporting and Data System) for brain MRI in multiple sclerosis follow-up. Which established reporting system provides standardized language for MS lesion characterization?",
    "options": {
      "A": "PIRADS used for prostate MRI standardization applied to MS brain lesion characterization",
      "B": "MAGNIMS criteria and McDonald criteria providing standardized MS lesion characterization guidelines",
      "C": "BIRADS reporting system for breast imaging applied to brain white matter lesion assessment",
      "D": "ACR TIRADS criteria used for white matter lesions in the same manner as thyroid nodule characterization"
    },
    "answer": "B",
    "explanation": "The MAGNIMS (Magnetic Resonance Imaging in Multiple Sclerosis) consortium criteria and McDonald diagnostic criteria provide standardized guidelines for MS lesion characterization and diagnosis, including specific definitions of periventricular, juxtacortical, infratentorial, and spinal cord lesions. These standardize MS diagnosis and follow-up reporting. PIRADS is for prostate, BIRADS for breast, and TIRADS for thyroid — none apply to MS brain lesion reporting. The McDonald criteria are the globally accepted diagnostic standard."
  },
  {
    "id": 293,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "For the ABR certifying exam, a radiologist must know the high-yield differential for bilateral basal ganglia T2 hyperintensity in an adult. Which diagnosis should top the list in a 65-year-old presenting with acute altered mental status after carbon monoxide exposure?",
    "options": {
      "A": "Wilson disease with symmetric basal ganglia copper deposition in a young adult with liver disease",
      "B": "Carbon monoxide poisoning with globus pallidus T2 hyperintensity from selective oxidative injury",
      "C": "Creutzfeldt-Jakob disease with cortical ribboning and diffusion restriction in the basal ganglia",
      "D": "Hypertensive encephalopathy with bilateral basal ganglia signal change from posterior reversible encephalopathy"
    },
    "answer": "B",
    "explanation": "Carbon monoxide poisoning causes characteristic bilateral globus pallidus T2 hyperintensity due to selective oxidative injury from CO binding to cytochrome oxidase, causing mitochondrial dysfunction and ischemic necrosis of the globus pallidus, which is highly susceptible due to its high metabolic demand. In the clinical context of CO exposure, this is the primary diagnosis. Wilson disease affects younger patients with liver disease. CJD shows cortical ribboning. PRES involves posterior white matter and cortex."
  },
  {
    "id": 294,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "On the ABR exam, a pattern recognition question shows T2 hyperintensity in the periaqueductal gray matter, mammillary bodies, and medial thalami on brain MRI. What is the classic clinical diagnosis this pattern predicts?",
    "options": {
      "A": "Central pontine myelinolysis from rapid correction of hyponatremia with pontine T2 hyperintensity",
      "B": "Wernicke encephalopathy from thiamine deficiency with classic periaqueductal and mammillary body signal",
      "C": "Posterior reversible encephalopathy syndrome involving posterior white matter and basal ganglia bilaterally",
      "D": "Deep cerebral venous thrombosis with bilateral thalamic T2 signal change from venous infarction"
    },
    "answer": "B",
    "explanation": "The classic MRI pattern of Wernicke encephalopathy (thiamine/B1 deficiency) includes T2/FLAIR and DWI hyperintensity in the periaqueductal gray matter, mammillary bodies, and medial/pulvinar thalami bilaterally, with enhancement on post-gadolinium images. This pattern in alcoholics or malnourished patients is a classic ABR teaching case. PRES affects posterior white matter. Central pontine myelinolysis affects the central pons. Deep cerebral venous thrombosis causes thalamic changes but not in the periaqueductal or mammillary distribution."
  },
  {
    "id": 295,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "ABR exam preparation requires knowledge of structured radiology report elements. The RADPEER program and ACR guidelines emphasize that the impression section should always contain which critical element for actionable communication?",
    "options": {
      "A": "A complete recapitulation of all imaging findings listed in the findings section of the report",
      "B": "A specific final diagnosis or leading differential with recommended follow-up or next imaging steps",
      "C": "The technical limitations of the examination and suggestions for improved future imaging protocol",
      "D": "The radiologist signature, dictation timestamp, and electronic signature verification number"
    },
    "answer": "B",
    "explanation": "ACR and RADPEER guidelines emphasize that the impression section must provide actionable clinical value: a specific diagnosis or differential diagnosis with management recommendations or suggested follow-up. The impression is the most clinician-facing part of the report and must not simply restate findings. Restating all findings belongs in the findings section. Technical limitations may be noted but are not the primary impression requirement. Signature elements are administrative, not clinical communication."
  },
  {
    "id": 296,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "During ABR preparation, a resident encounters a T1 hypointense, T2 hyperintense extra-axial posterior fossa lesion at the cerebellopontine angle with no enhancement and restricted diffusion on DWI. What is the most likely diagnosis?",
    "options": {
      "A": "Acoustic neuroma (vestibular schwannoma) with intracanalicular extension and post-contrast enhancement",
      "B": "Epidermoid cyst with restricted diffusion mimicking DWI acute infarction and non-enhancement",
      "C": "Meningioma with dural tail sign and homogeneous enhancement at the cerebellopontine angle",
      "D": "Arachnoid cyst following CSF signal on all sequences with no diffusion restriction present"
    },
    "answer": "B",
    "explanation": "Epidermoid cysts are the classic CPA lesion that follows CSF on T1 and T2 but demonstrates restricted diffusion (bright on DWI, dark on ADC) due to densely packed cholesterol crystals and desquamated epithelial cells restricting water motion. This restricted diffusion distinguishes epidermoids from arachnoid cysts (no diffusion restriction, follows CSF signal). Schwannomas and meningiomas enhance. The non-enhancing CPA mass with restricted diffusion is pathognomonic for epidermoid cyst on ABR exam."
  },
  {
    "id": 297,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "For ABR exam high-yield memorization, which primary brain tumor arises along the ventricular surface in adults and demonstrates homogeneous enhancement with calcification in a periventricular location, commonly presenting with obstructive hydrocephalus?",
    "options": {
      "A": "Central neurocytoma arising from the lateral ventricle septum pellucidum region in young adults",
      "B": "Subependymoma arising from the fourth ventricle floor in middle-aged and elderly male patients",
      "C": "Ependymoma of the fourth ventricle extending through foramina of Luschka and Magendie",
      "D": "Choroid plexus papilloma arising from the lateral ventricle choroid plexus in adult patients"
    },
    "answer": "A",
    "explanation": "Central neurocytoma is a high-yield ABR teaching case: a well-circumscribed intraventricular mass attached to the septum pellucidum or lateral ventricular wall in young adults (20-40 years), showing heterogeneous enhancement, calcification, and a bubbly or soap-bubble internal architecture. It typically causes obstructive hydrocephalus. Subependymoma is non-enhancing. Fourth ventricle ependymoma extends through foramina (plastic ependymoma) in children. Choroid plexus papilloma is a less common differential."
  },
  {
    "id": 298,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "ABR certifying exam preparation includes mastery of leptomeningeal enhancement patterns. Which MRI sequence has the highest sensitivity for detecting leptomeningeal enhancement in bacterial meningitis?",
    "options": {
      "A": "Standard T1 post-gadolinium spin echo sequence at 1.5T without fat saturation technique",
      "B": "FLAIR post-gadolinium sequence showing leptomeningeal enhancement with CSF signal suppression",
      "C": "T2-weighted fast spin echo sequence without gadolinium showing cortical signal change directly",
      "D": "DWI sequence showing diffusion restriction in sulcal CSF from purulent material accumulation"
    },
    "answer": "B",
    "explanation": "Post-gadolinium FLAIR (fluid-attenuated inversion recovery) has significantly higher sensitivity for leptomeningeal enhancement than standard post-gadolinium T1 sequences. By suppressing the high CSF signal on FLAIR, subtle leptomeningeal gadolinium enhancement becomes conspicuous against the dark suppressed CSF background. Conventional T1 post-gadolinium may miss thin or subtle leptomeningeal enhancement. Post-gadolinium FLAIR is the sequence of choice for detecting leptomeningeal disease, carcinomatous meningitis, and subarachnoid blood."
  },
  {
    "id": 299,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "For ABR exam, a resident must recognize the imaging features of progressive multifocal leukoencephalopathy (PML) in an HIV patient. Which MRI feature best distinguishes PML from HIV encephalopathy on brain MRI?",
    "options": {
      "A": "Bilateral symmetric periventricular white matter T2 hyperintensity without mass effect or enhancement",
      "B": "Asymmetric subcortical U-fiber involvement with scalloped cortical margin and no mass effect",
      "C": "Symmetric basal ganglia T2 signal change from HIV encephalopathy without cortical involvement",
      "D": "Enhancing white matter lesions with mass effect indicating an immune reconstitution inflammatory response"
    },
    "answer": "B",
    "explanation": "PML classically involves the subcortical U-fibers in an asymmetric distribution with a scalloped cortical margin (following the cortical convolutions), reflects demyelination from JC virus infection. It characteristically lacks mass effect and enhancement in its classic form (though IRIS-PML can enhance). HIV encephalopathy shows bilateral symmetric periventricular white matter changes without subcortical U-fiber involvement. The asymmetric U-fiber scalloped pattern with no enhancement is the key ABR distinguishing feature of PML."
  },
  {
    "id": 300,
    "domain": "Advanced Neuroimaging Techniques",
    "chapter": 32,
    "question": "On the ABR certifying exam, a resident must correctly interpret the ASPECTS score on non-contrast CT for acute ischemic stroke triage. For a patient with left MCA occlusion, the baseline ASPECTS is 6. What does this score indicate for IV tPA and mechanical thrombectomy eligibility?",
    "options": {
      "A": "ASPECTS 6 indicates minimal infarct core with excellent prognosis and strong thrombectomy benefit",
      "B": "ASPECTS 6 indicates moderate established infarct; thrombectomy may still benefit with clinical correlation",
      "C": "ASPECTS 6 below threshold of 7 is absolute contraindication to both IV tPA and thrombectomy",
      "D": "ASPECTS scoring does not apply to left MCA strokes only being valid for right hemisphere infarction"
    },
    "answer": "B",
    "explanation": "ASPECTS (Alberta Stroke Program Early CT Score) ranges from 0-10, with higher scores indicating less infarct established. ASPECTS 6 indicates early ischemic changes in 4 of 10 MCA territory regions, representing moderate established infarct. Current thrombectomy trials (DAWN, DEFUSE-3) have shown benefit with ASPECTS 6-10, and extended window trials have included lower ASPECTS patients. ASPECTS below 6 (0-5) suggests large established infarct with higher hemorrhagic transformation risk. There is no absolute ASPECTS cutoff barring all intervention; clinical judgment is required."
  }
];
