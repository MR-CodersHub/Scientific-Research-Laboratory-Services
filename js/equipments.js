/**
 * LabSphere Equipment Directory Data & Interactive Controller
 * Uses verified external Wikimedia Commons laboratory instrument photography.
 */
(function () {
  const EQUIPMENT_DATA = [
    {
      id: "uv-visible-spectrophotometer",
      name: "UV-Visible Spectrophotometer",
      category: "Chemical Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mettler_Toledo_UV7_Spectrophotometer.jpg?width=900",
      description: "Optical analytical instrument for measuring light absorbance and transmission across ultraviolet and visible wavelengths.",
      overview: "A UV-Visible Spectrophotometer examines how liquid or dissolved chemical samples absorb ultraviolet and visible light across defined wavelength ranges.",
      purpose: "Supports qualitative screening, concentration-related observations, and comparative purity assessment in analytical chemistry.",
      application: "Optical absorbance & solution screening",
      relatedService: "chemical-analysis",
      relatedServiceLabel: "Chemical Analysis",
      keywords: ["uv-vis", "spectrophotometer", "absorbance", "optical", "chemical"]
    },
    {
      id: "ftir-spectrometer",
      name: "FTIR Spectrometer",
      category: "Chemical Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/FTIR_spectrometer.png?width=900",
      description: "Fourier Transform Infrared spectroscopy system for examining molecular vibrational signatures in organic and polymeric samples.",
      overview: "An FTIR Spectrometer directs infrared radiation through or onto a specimen to record characteristic molecular absorption patterns.",
      purpose: "Assists in identifying functional groups, comparing polymer or chemical formulations, and investigating unknown residues.",
      application: "Molecular & functional group identification",
      relatedService: "chemical-analysis",
      relatedServiceLabel: "Chemical Analysis",
      keywords: ["ftir", "infrared", "spectroscopy", "polymer", "chemical"]
    },
    {
      id: "analytical-balance",
      name: "Analytical Balance",
      category: "Chemical Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Analytical_Balance.JPG?width=900",
      description: "Enclosed high-sensitivity laboratory weighing instrument designed for accurate mass measurement of small specimens.",
      overview: "An Analytical Balance features a draft-shielded weighing chamber to minimize air-current disturbances during precision mass determination.",
      purpose: "Essential for preparing standard solutions, weighing reagents, and recording specimen mass prior to chemical or gravimetric examination.",
      application: "High-precision mass & reagent preparation",
      relatedService: "chemical-analysis",
      relatedServiceLabel: "Chemical Analysis",
      keywords: ["balance", "weighing", "mass", "gravimetric", "chemical"]
    },
    {
      id: "digital-ph-meter",
      name: "Digital pH Meter",
      category: "Chemical Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/PH_Meter_01.jpg?width=900",
      description: "Benchtop electrochemical instrument for measuring hydrogen-ion activity (acidity or alkalinity) in aqueous solutions.",
      overview: "A Digital pH Meter pairs a sensitive glass electrode with a digital readout to determine solution pH and millivolt potential.",
      purpose: "Supports solution characterization, buffer verification, and chemical reaction monitoring.",
      application: "Acidity, alkalinity & solution profiling",
      relatedService: "chemical-analysis",
      relatedServiceLabel: "Chemical Analysis",
      keywords: ["ph", "acidity", "alkalinity", "electrode", "electrochemical"]
    },
    {
      id: "universal-testing-machine",
      name: "Universal Testing Machine",
      category: "Material Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Modern_universal_testing_machine.jpg?width=900",
      description: "Electromechanical or hydraulic load frame designed to evaluate material response under controlled tensile or compressive force.",
      overview: "A Universal Testing Machine applies controlled axial loads to mounted material specimens while recording force and displacement.",
      purpose: "Used to investigate tensile strength, elongation, compressive behavior, and flexural response of engineered materials.",
      application: "Tensile, compression & mechanical evaluation",
      relatedService: "material-testing",
      relatedServiceLabel: "Material Testing",
      keywords: ["utm", "tensile", "compression", "strength", "mechanical", "material"]
    },
    {
      id: "hardness-testing-machine",
      name: "Hardness Testing Machine",
      category: "Material Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rockwell_hardness_tester_001.jpg?width=900",
      description: "Indentation-based material testing instrument for evaluating surface resistance to localized plastic deformation.",
      overview: "A Hardness Testing Machine presses a standardized indenter into a prepared material surface under a controlled load.",
      purpose: "Provides comparative insight into surface hardness, heat-treatment effects, and wear-related material characteristics.",
      application: "Surface indentation & hardness evaluation",
      relatedService: "material-testing",
      relatedServiceLabel: "Material Testing",
      keywords: ["hardness", "rockwell", "indentation", "metal", "material"]
    },
    {
      id: "metallurgical-microscope",
      name: "Metallurgical Microscope",
      category: "Material Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rosenhain_Metallurgical_Microscope.png?width=900",
      description: "Reflected-light optical microscope configured for inspecting opaque metallic, alloy, and composite surfaces.",
      overview: "A Metallurgical Microscope uses vertical reflected illumination to examine polished or etched opaque specimens.",
      purpose: "Supports observation of surface features, grain structure, coatings, and micro-scale material characteristics.",
      application: "Opaque surface & microstructure inspection",
      relatedService: "material-testing",
      relatedServiceLabel: "Material Testing",
      keywords: ["metallurgical", "microscope", "grain", "alloy", "surface"]
    },
    {
      id: "digital-vernier-caliper",
      name: "Digital Vernier Caliper",
      category: "Material Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Digital_caliper.jpg?width=900",
      description: "Precision dimensional measurement instrument for verifying specimen thickness, width, and internal or external geometry.",
      overview: "A Digital Vernier Caliper provides clear digital readouts of linear dimensions across prepared test coupons and components.",
      purpose: "Supports dimensional verification prior to mechanical testing and general specimen inspection.",
      application: "Dimensional & specimen geometry checks",
      relatedService: "material-testing",
      relatedServiceLabel: "Material Testing",
      keywords: ["caliper", "dimensional", "geometry", "thickness", "measurement"]
    },
    {
      id: "turbidity-meter",
      name: "Turbidity Meter",
      category: "Environmental Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Turbidimeters.JPG?width=900",
      description: "Optical instrument for assessing water clarity by measuring light scattered by suspended particulates.",
      overview: "A Turbidity Meter directs a light beam through a water sample vial and measures scattered light at a defined angle.",
      purpose: "Supports environmental water quality assessment, filtration monitoring, and suspended-solid evaluation.",
      application: "Water clarity & particulate assessment",
      relatedService: "environmental-testing",
      relatedServiceLabel: "Environmental Testing",
      keywords: ["turbidity", "water", "clarity", "environmental", "particulates"]
    },
    {
      id: "conductivity-meter",
      name: "Conductivity Meter",
      category: "Environmental Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Conductivity_Meter_using_Hanna_HI8033.jpg?width=900",
      description: "Analytical instrument for measuring electrical conductivity and ionic presence in water and aqueous extracts.",
      overview: "A Conductivity Meter measures the ability of an aqueous sample to conduct electrical current between probe electrodes.",
      purpose: "Provides rapid insight into dissolved ionic content in surface water, process water, and soil extract studies.",
      application: "Ionic content & water quality screening",
      relatedService: "environmental-testing",
      relatedServiceLabel: "Environmental Testing",
      keywords: ["conductivity", "ions", "water", "soil extract", "environmental"]
    },
    {
      id: "dissolved-oxygen-meter",
      name: "Dissolved Oxygen Meter",
      category: "Environmental Testing",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dissolved_oxygen_meter.jpg?width=900",
      description: "Dedicated sensor-based instrument for evaluating dissolved oxygen levels in environmental and research water samples.",
      overview: "A Dissolved Oxygen Meter uses an electrochemical or optical probe to determine oxygen concentration in liquid samples.",
      purpose: "Supports ecological water studies, aquatic assessment, and environmental monitoring investigations.",
      application: "Aquatic oxygen & environmental monitoring",
      relatedService: "environmental-testing",
      relatedServiceLabel: "Environmental Testing",
      keywords: ["dissolved oxygen", "do meter", "water", "aquatic", "environmental"]
    },
    {
      id: "laboratory-centrifuge",
      name: "Laboratory Centrifuge",
      category: "Sample Preparation & Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tabletop_centrifuge.jpg?width=900",
      description: "Rotational separation instrument for isolating suspended solids, precipitates, or liquid phases by density.",
      overview: "A Laboratory Centrifuge spins sample tubes at controlled speeds to separate components of different densities.",
      purpose: "Prepares clarified supernatants and separated phases ahead of chemical or environmental analysis.",
      application: "Phase separation & sample clarification",
      relatedService: "sample-analysis",
      relatedServiceLabel: "Sample Analysis",
      keywords: ["centrifuge", "separation", "preparation", "supernatant", "sample"]
    },
    {
      id: "hot-air-oven",
      name: "Hot Air Oven",
      category: "Sample Preparation & Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Laboratory_oven.jpg?width=900",
      description: "Temperature-controlled convection chamber for drying glassware, moisture determination, and thermal conditioning.",
      overview: "A Hot Air Oven circulates heated air uniformly inside an insulated chamber for controlled thermal treatment.",
      purpose: "Supports moisture-loss preparation, soil or sample drying, and glassware conditioning.",
      application: "Controlled drying & thermal conditioning",
      relatedService: "sample-analysis",
      relatedServiceLabel: "Sample Analysis",
      keywords: ["oven", "drying", "thermal", "moisture", "preparation"]
    },
    {
      id: "laboratory-microscope",
      name: "Laboratory Microscope",
      category: "Sample Preparation & Analysis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Optical_microscope_nikon_alphaphot.jpg?width=900",
      description: "Multi-objective transmitted-light optical microscope for detailed visual examination of prepared slides and specimens.",
      overview: "A Laboratory Microscope magnifies fine specimen structures using precision objective lenses and adjustable illumination.",
      purpose: "Enables systematic visual inspection of particulates, prepared slides, and sample morphology.",
      application: "Optical magnification & specimen inspection",
      relatedService: "sample-analysis",
      relatedServiceLabel: "Sample Analysis",
      keywords: ["microscope", "optical", "magnification", "slide", "inspection"]
    }
  ];

  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function applyImageFallback(img) {
    img.addEventListener('error', function () {
      if (this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = 'true';
      this.src = 'assets/images/equip-analytical.jpg';
    });
  }

  function openEquipmentModal(item) {
    document.getElementById('eqModalCat').textContent = item.category;
    document.getElementById('eqModalTitle').textContent = item.name;
    const img = document.getElementById('eqModalImg');
    img.src = item.image;
    img.alt = item.name;
    applyImageFallback(img);

    document.getElementById('eqModalOverview').textContent = item.overview;
    document.getElementById('eqModalPurpose').textContent = item.purpose;
    document.getElementById('eqModalApp').textContent = item.application;

    const relLink = document.getElementById('eqModalServiceLink');
    relLink.textContent = `Explore ${item.relatedServiceLabel} →`;
    relLink.href = `service-details.html?id=${encodeURIComponent(item.relatedService)}`;

    const modalEl = document.getElementById('lsEquipmentModal');
    if (window.bootstrap && modalEl) {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  function initEquipmentDirectory() {
    const grid = document.getElementById('lseDirectoryGrid');
    const noResults = document.getElementById('lseNoResults');
    const searchInput = document.getElementById('lseSearchInput');
    const filterButtons = document.querySelectorAll('[data-lse-filter]');
    if (!grid) return;

    let activeFilter = 'All Equipment';
    let searchQuery = '';

    function render() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = EQUIPMENT_DATA.filter((item) => {
        const matchCat = activeFilter === 'All Equipment' || item.category === activeFilter;
        if (!matchCat) return false;
        if (!q) return true;
        const haystack = [
          item.name,
          item.category,
          item.application,
          item.description,
          ...(item.keywords || [])
        ].join(' ').toLowerCase();
        return haystack.includes(q);
      });

      clearEl(grid);

      if (!filtered.length) {
        if (noResults) noResults.classList.remove('d-none');
        return;
      }

      if (noResults) noResults.classList.add('d-none');

      filtered.forEach((item) => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';

        const card = document.createElement('article');
        card.className = 'lse-item-card';

        const media = document.createElement('div');
        media.className = 'lse-item-media';
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.loading = 'lazy';
        img.decoding = 'async';
        applyImageFallback(img);
        media.appendChild(img);

        const body = document.createElement('div');
        body.className = 'lse-item-body';

        const tagWrap = document.createElement('div');
        const tag = document.createElement('span');
        tag.className = 'ls-category-tag mb-2';
        tag.textContent = item.category;
        tagWrap.appendChild(tag);

        const h3 = document.createElement('h3');
        h3.className = 'h5 mb-2';
        h3.textContent = item.name;

        const desc = document.createElement('p');
        desc.className = 'small text-secondary mb-3 flex-grow-1';
        desc.textContent = item.description;

        const app = document.createElement('div');
        app.className = 'lse-item-app';
        app.textContent = `Primary Application: ${item.application}`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ls-btn ls-btn-outline-teal w-100';
        btn.style.padding = '0.6rem 1rem';
        btn.style.fontSize = '0.86rem';
        btn.textContent = 'View Information';
        btn.addEventListener('click', () => openEquipmentModal(item));

        body.append(tagWrap, h3, desc, app, btn);
        card.append(media, body);
        col.appendChild(card);
        grid.appendChild(col);
      });
    }

    function setFilter(cat) {
      activeFilter = cat;
      filterButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.lseFilter === cat));
      render();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => setFilter(btn.dataset.lseFilter));
    });

    // Category cards in Section 3 jump & filter directory
    document.querySelectorAll('[data-lse-jump-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setFilter(btn.dataset.lseJumpCat);
        const dir = document.getElementById('equipment-directory');
        if (dir) dir.scrollIntoView({ behavior: 'smooth' });
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
      });
    }

    const resetBtn = document.getElementById('lseResetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        setFilter('All Equipment');
      });
    }

    // Apply fallback to all static external images on page
    document.querySelectorAll('img[src^="https://"]').forEach(applyImageFallback);

    render();
  }

  document.addEventListener('DOMContentLoaded', initEquipmentDirectory);
})();
