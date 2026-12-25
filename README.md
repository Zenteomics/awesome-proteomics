<!-- markdownlint-disable MD007 MD010 MD033 MD036 MD041 -->

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/awesome-proteomics-lockup-on-dark.png">
    <img src="media/awesome-proteomics-lockup-on-light.png" alt="Awesome Proteomics" width="480">
  </picture>
</p>

<h1 align="center">Awesome Proteomics</h1>

<p align="center">
  A curated list of tools, resources, and knowledge for mass spectrometry-based proteomics - covering both bottom-up (peptide-centric) and top-down (proteoform-centric) approaches.
</p>

<p align="center">
  <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
  <a href="LICENSE"><img src="media/badges/awesome-proteomics-badge-license.png" height="20" alt="CC0 1.0"></a>
  <a href="CONTRIBUTING.md"><img src="media/badges/awesome-proteomics-badge-contributions.png" height="20" alt="Contributions Welcome"></a>
</p>

<p align="center">
  <a href="guides/"><img src="media/badges/awesome-proteomics-badge-guides.png" height="20" alt="Guides"></a>
  <a href="workflows/"><img src="media/badges/awesome-proteomics-badge-workflows.png" height="20" alt="Workflows"></a>
  <a href="GOVERNANCE.md"><img src="media/badges/awesome-proteomics-badge-governance.png" height="20" alt="Governance"></a>
  <a href="CODE_OF_CONDUCT.md"><img src="media/badges/awesome-proteomics-badge-code-of-conduct.png" height="20" alt="Code of Conduct"></a>
</p>

> **New to proteomics data?** [Start here &rarr;](guides/beginners-guide.md)

**Website:** [awesome.zenteomics.com](https://awesome.zenteomics.com) to search, filter and browse the list; the whole list as JSON at [/list.json](https://awesome.zenteomics.com/list.json).

_Inclusion does not constitute endorsement. Tools free only for academic use are marked with 🎓, paid tools with 💰. See the [contribution guidelines](CONTRIBUTING.md) for entry format and quality bar._

**Scope:** Mass spectrometry-based proteomics. The list currently leans toward bottom-up / shotgun proteomics, with top-down / native approaches covered more selectively while our coverage grows. Affinity- and aptamer-based platforms (for example Olink and SomaScan) are out of scope; this list deliberately stays MS-focused.

---

## Contents

- [Contents](#contents)
- [Legend](#legend)
- [General Resources](#general-resources)
  - [Start Here: Tutorials \& Practical Guides](#start-here-tutorials--practical-guides)
  - [Courses \& Training](#courses--training)
  - [Books](#books)
  - [Reference \& Standards](#reference--standards)
  - [Reviews \& Perspectives](#reviews--perspectives)
  - [Milestone Papers](#milestone-papers)
  - [Blogs, Podcasts \& Media](#blogs-podcasts--media)
  - [Related Lists](#related-lists)
- [Mass Spectrometry Fundamentals](#mass-spectrometry-fundamentals)
  - [Advanced MS Applications](#advanced-ms-applications)
- [Sample Preparation](#sample-preparation)
  - [In Silico Digestion](#in-silico-digestion)
- [Discovery Proteomics](#discovery-proteomics)
- [Top-Down Proteomics](#top-down-proteomics)
- [Quantitative Proteomics](#quantitative-proteomics)
  - [Label-Free Quantification](#label-free-quantification)
  - [DIA Tools](#dia-tools)
  - [Targeted / SRM / PRM](#targeted--srm--prm)
  - [Label-Based Quantification (TMT, SILAC, iTRAQ)](#label-based-quantification-tmt-silac-itraq)
- [Post-Translational Modifications](#post-translational-modifications)
  - [General PTM Analysis](#general-ptm-analysis)
  - [Phosphoproteomics](#phosphoproteomics)
  - [Glycoproteomics](#glycoproteomics)
  - [Other Modification Types](#other-modification-types)
  - [PTM Knowledge Bases](#ptm-knowledge-bases)
- [Single-Cell Proteomics](#single-cell-proteomics)
- [Bioinformatics \& Computational Tools](#bioinformatics--computational-tools)
  - [Data Formats & Conversion](#data-formats--conversion)
  - [Identification](#identification)
  - [Statistical Analysis](#statistical-analysis)
  - [Enrichment & Networks](#enrichment--networks)
  - [Interaction Proteomics](#interaction-proteomics)
  - [Sequence Annotation & Prediction](#sequence-annotation--prediction)
  - [Visualization](#visualization)
  - [Quality Control](#quality-control)
  - [Pipelines \& Frameworks](#pipelines--frameworks)
  - [Cloud \& HPC](#cloud--hpc)
- [AI \& Machine Learning in Proteomics](#ai--machine-learning-in-proteomics)
  - [Prediction Services & Structure Models](#prediction-services--structure-models)
- [Data Repositories \& Standards](#data-repositories--standards)
- [Protein Databases \& Knowledge Bases](#protein-databases--knowledge-bases)
  - [Sequence \& Function Knowledge Bases](#sequence--function-knowledge-bases)
  - [Structure Databases](#structure-databases)
  - [Families, Domains \& Ontologies](#families-domains--ontologies)
  - [Enzymes \& Peptidases](#enzymes--peptidases)
  - [Pathways \& Interactions](#pathways--interactions)
  - [Disease, Drug \& Target Knowledge Bases](#disease-drug--target-knowledge-bases)
  - [Expression \& Proteoform Atlases](#expression--proteoform-atlases)
- [Multi-Omics Integration](#multi-omics-integration)
- [Specialized Applications](#specialized-applications)
  - [Metaproteomics](#metaproteomics)
  - [Proteogenomics](#proteogenomics)
  - [Immunopeptidomics \& Other Applications](#immunopeptidomics--other-applications)
- [Deprecated \& Legacy](#deprecated--legacy)
- [Community \& Organizations](#community--organizations)
- [Research Labs \& Software Portals](#research-labs--software-portals)
- [Guides \& Workflows](#guides--workflows)

---

## Legend

Each entry follows the format `[Name](link) - One-line description.` with optional tags so you can tell, at a glance, how to run a tool and what it does.

**Data type** - what it processes:

| Tag            | Meaning                                         |
| -------------- | ----------------------------------------------- |
| `[DDA]`        | Data-dependent acquisition                      |
| `[DIA]`        | Data-independent acquisition (SWATH, diaPASEF)  |
| `[Label-Free]` | Label-free quantification, from DDA or DIA data |
| `[TMT]`        | Isobaric labeling (TMT, iTRAQ)                  |
| `[SILAC]`      | SILAC metabolic labeling                        |
| `[Targeted]`   | Targeted assays: SRM (also called MRM) and PRM  |

`[DDA]` and `[DIA]` say how spectra were acquired; `[Label-Free]`, `[TMT]` and `[SILAC]` say how peptides are quantified, so a tool can carry one of each. No data-type tag means the tool is not specific to one acquisition mode or labeling strategy.

**Interface** - how you use it:

| Tag     | Meaning                                                           |
| ------- | ----------------------------------------------------------------- |
| `[CLI]` | Runs from the command line (terminal tool or shell script)        |
| `[GUI]` | Graphical desktop or web application                              |
| `[API]` | Library or functions you call from code, or a documented web API  |

Databases carry no `[GUI]`, since every database has a website; they carry `[API]` when they document programmatic access.

**Status** - maturity and licensing:

| Emoji | Meaning                                                              |
| ----- | -------------------------------------------------------------------- |
| 🎓    | Free for academic and non-profit use; commercial use needs a license |
| 💰    | Paid for everyone, or runs only inside paid software                 |
| 📦    | Official container image (Docker / Singularity)                      |
| 🧪    | Experimental: beta, prototype, or neither a release nor a paper      |

**Platform** - shown only when support is non-obvious or restricted:

| Emoji | Meaning |
| ----- | ------- |
| 🐧    | Linux   |
| 🪟    | Windows |
| 🍎    | macOS   |

Tags stack in this order: data type, interface, status, platform, as in `[DIA]` `[Label-Free]` `[CLI]` 🎓 🐧 🪟. No platform emoji means the tool is broadly cross-platform or runs in the browser.

---

## General Resources

_Last Verified: Q4 2026_

> Start-here guides, courses, books, key reviews, milestone papers, community media, and related curated lists. Includes clinical and medical proteomics resources.

### Start Here: Tutorials & Practical Guides

- [A beginner's guide to mass spectrometry-based proteomics](https://doi.org/10.1042/bio20200057) - Introduction in The Biochemist (2020) to mass spectrometer components, sample preparation, and quantification strategies.
- [An Introduction to Mass Spectrometry-Based Proteomics](https://doi.org/10.1021/acs.jproteome.2c00838) - Illustrated tutorial by Shuken (2023, Journal of Proteome Research) covering a label-free quantitative experiment from sample preparation to protein-group analysis.
- [Comprehensive Overview of Bottom-Up Proteomics Using Mass Spectrometry](https://doi.org/10.1021/acsmeasuresciau.3c00068) - Handbook by Jiang, Meyer, et al. (2024, ACS Measurement Science Au) covering the bottom-up workflow from biochemistry basics to biological interpretation, also published as a web tutorial at [proteomics-tutorial](https://jessegmeyerlab.github.io/proteomics-tutorial/).
- [A researcher's guide to mass spectrometry-based proteomics](https://doi.org/10.1002/pmic.201600113) - Instrument primer by Savaryn, Toby, and Kelleher (2016, Proteomics) explaining LC-MS ion physics and analyzer components (ion optics, traps, quadrupoles, Orbitrap) for readers without a physics background.
- [Data-independent acquisition-based SWATH-MS for quantitative proteomics: a tutorial](https://doi.org/10.15252/msb.20178126) - Tutorial by Ludwig et al. (2018, Molecular Systems Biology) on designing and analyzing DIA/SWATH-MS experiments. (open access)
- [R for Mass Spectrometry (book)](https://rformassspectrometry.github.io/book/) - Online book teaching mass spectrometry and proteomics data handling and analysis with the R for Mass Spectrometry packages.
- [ProteomicsEducation (Payne Lab)](https://github.com/PayneLab/ProteomicsEducation) - Open Colab tutorials on computational proteomics (ID/quant) and peptide embeddings for machine learning ([paper](https://doi.org/10.1021/acs.jproteome.5c00563)).

### Courses & Training

- [EMBL-EBI Proteomics Bioinformatics](https://www.ebi.ac.uk/training/events/proteomics-bioinformatics-2027) - Paid face-to-face EMBL-EBI course on search engines, quantification, data repositories and downstream analysis (2027 edition).
- [Proteomics: An Introduction (EMBL-EBI)](https://www.ebi.ac.uk/training/online/courses/proteomics-an-introduction) - Free self-paced course introducing proteomics concepts and EMBL-EBI resources.
- [May Institute](https://computationalproteomics.khoury.northeastern.edu/) - Annual Northeastern University program on computation and statistics for MS-based proteomics with hands-on open-source tool training.
- [Broad Institute Proteomics Tutorials and Workshops](https://www.broadinstitute.org/proteomics/tutorials-and-workshops) - Tutorials and workshop materials on proteomics technologies and methods from the Broad Proteomics Platform.
- [Proteomics Academy](https://www.proteomics-academy.org/) - Free educational materials and curated links to community Q&A platforms maintained by EuBIC-MS and the EuPA education committee.
- [ProteomicsML](https://proteomicsml.org/) - Community-curated ML-ready proteomics datasets and tutorials spanning peptide RT, fragmentation, ion mobility, and detectability prediction ([paper](https://doi.org/10.1021/acs.jproteome.2c00629)).
- [CompOmics Lectures](https://www.youtube.com/playlist?list=PLXxp6nsBenSX_W8DiOocKJ0laNauYNdYl) - YouTube playlist ("Mass spectrometry basics") covering MS fundamentals with a proteomics focus.
- [HUMOS](https://github.com/SimpleNumber/HUMOS) - Interactive Orbitrap teaching app that simulates spectra of peptide mixtures to show how resolution, duty cycle, ion accumulation, dynamic range and BoxCar change results ([paper](https://doi.org/10.1021/acs.jproteome.0c00395)). `[GUI]` 📦

### Books

- [Introduction to Proteomics: Tools for the New Biology](https://link.springer.com/book/10.1007/978-1-59259-130-5) - Liebler (2002) textbook on protein and peptide separation, mass spectrometry, and data analysis for biologists.
- [Computational and Statistical Methods for Protein Quantification by Mass Spectrometry](https://onlinelibrary.wiley.com/doi/book/10.1002/9781118494042) - Eidhammer, Barsnes, Eide, and Martens (2013, Wiley) textbook on the computational and statistical foundations of protein identification and quantification.

### Reference & Standards

> Reporting guidelines, terminology, and community reference studies. For data formats and controlled vocabularies see [Data Repositories & Standards](#data-repositories--standards).

- [HUPO-PSI Minimum Reporting Guidelines (MIAPE)](https://www.psidev.info/miape) - Community-developed guidelines specifying the minimum information needed to report and interpret a proteomics experiment.
- [Definitions of Terms Relating to Mass Spectrometry (IUPAC Recommendations)](https://doi.org/10.1351/PAC-REC-06-04-06) - Murray et al. (2013, Pure and Applied Chemistry) reference defining standardized mass spectrometry terminology.
- [ABRF Proteomics Research Group (PRG)](https://abrf.org/research-groups/proteomics-research-group-prg/) - Volunteer group that runs collaborative inter-laboratory studies of protein analysis methods.
- [ProteoBench](https://proteobench.readthedocs.io/en/stable/) - Open platform for benchmarking proteomics workflows, with label-free quantification, entrapment-based FDR and de novo modules, run through a web app ([preprint](https://doi.org/10.64898/2025.12.09.692895)). `[GUI]`

### Reviews & Perspectives

- [Mass spectrometry-based proteomics](https://doi.org/10.1038/nature01511) - Aebersold and Mann (2003, Nature) review of the principles, instrumentation, and applications of MS-based proteomics.
- [The ABC's (and XYZ's) of peptide sequencing](https://doi.org/10.1038/nrm1468) - Steen and Mann (2004, Nature Reviews Molecular Cell Biology) primer on peptide fragmentation and tandem mass spectrometry.
- [Quantitative, high-resolution proteomics for data-driven systems biology](https://doi.org/10.1146/annurev-biochem-061308-093216) - Cox and Mann (2011, Annual Review of Biochemistry) review of high-accuracy quantitative proteomics methods.
- [Protein analysis by shotgun/bottom-up proteomics](https://doi.org/10.1021/cr3003533) - Zhang, Fonslow, Shan, Baek, and Yates (2013, Chemical Reviews) reference on the bottom-up proteomics workflow.
- [Mass-spectrometric exploration of proteome structure and function](https://doi.org/10.1038/nature19949) - Aebersold and Mann (2016, Nature) review of the scope and capabilities of MS-based proteomics.
- [Progress in top-down proteomics and the analysis of proteoforms](https://pubmed.ncbi.nlm.nih.gov/27306313/) - Toby, Fornelli, and Kelleher (2016, Annual Review of Analytical Chemistry) review of intact-protein top-down analysis.
- [Proteomic and interactomic insights into the molecular basis of cell functional diversity](https://doi.org/10.1038/s41580-020-0231-2) - Bludau and Aebersold (2020, Nature Reviews Molecular Cell Biology) review of how proteoforms, interactions, and modifications generate functional diversity.
- [Mass-spectrometry-based proteomics: from single cells to clinical applications](https://doi.org/10.1038/s41586-025-08584-0) - Guo, Steen, and Mann (2025, Nature) review of advances in sample preparation, instrumentation, data acquisition, and single-cell and clinical applications.
- [Focus on single-cell proteomics (Nature Methods)](https://www.nature.com/collections/bdfhafhdeb) - Nature Methods collection on single-cell proteomics.

### Milestone Papers

- [Proteoform: a single term describing protein complexity](https://doi.org/10.1038/nmeth.2369) - Smith, Kelleher, et al. (2013, Nature Methods) proposes "proteoform" as the term for the molecular forms of a protein.
- [A draft map of the human proteome](https://doi.org/10.1038/nature13302) - Kim et al. (2014, Nature) mass spectrometry profiling of 30 human tissues and cell types covering proteins from about 84% of protein-coding genes.
- [Mass-spectrometry-based draft of the human proteome](https://doi.org/10.1038/nature13319) - Wilhelm et al. (2014, Nature) draft human proteome assembled from large-scale datasets and released through [ProteomicsDB](https://www.proteomicsdb.org/).
- [The Human Proteoform Project: defining the human proteome](https://doi.org/10.1126/sciadv.abk0734) - Smith, Kelleher, et al. (2021, Science Advances) proposal for a reference set of human proteoforms.

### Blogs, Podcasts & Media

- [News in Proteomics Research](https://proteomicsnews.blogspot.com/) - Blog by Ben Orsburn covering new papers, software and instrument developments in proteomics.
- [The Proteomics Show](https://open.spotify.com/show/3R8aGNVMKwfovkWWRVnu4E) - Interview podcast featuring proteomics researchers.

### Related Lists

- [Awesome De Novo Peptide Sequencing](https://jeroen.vangoey.be/awesome_de_novo_peptide_sequencing/) - Catalogs de novo peptide sequencing algorithms, post-processors, applications and benchmarks, with a downloadable SQLite database of the papers ([GitHub](https://github.com/BioGeek/awesome_de_novo_peptide_sequencing)).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Mass Spectrometry Fundamentals

_Last Verified: Q4 2026_

> Tools and references for interpreting spectra and planning experiments, with advanced MS applications (spatial proteomics, structural MS, HDX-MS, XL-MS, ion mobility) as a sub-topic.
>
> Conceptual introductions to instrumentation and workflows are listed under [General Resources](#general-resources). The tools below help interpret spectra and plan experiments.

- [Protein Prospector](https://prospector.ucsf.edu/) - Web suite for MS-based sequence database searching with utilities (MS-Product, MS-Digest, MS-Isotope) for calculating fragment ions, in silico digests, and isotope patterns. `[CLI]` `[GUI]`
- [NIST Mass and Fragment Calculator](https://www.nist.gov/services-resources/software/nist-mass-and-fragment-calculator-software) - Free Windows calculator for peptide and protein masses and b/y/c/z fragment m/z, with Monte Carlo uncertainty and common modifications. `[GUI]` 🪟
- [ChemCalc](https://www.chemcalc.org/) - Web toolset for mass spectrometry calculations, including a molecular formula calculator. `[GUI]`
- [UW Proteomics Resource Tools](https://proteomicsresource.washington.edu/tools/) - Online calculators for MS/MS fragmentation, in silico digestion, and isotope distributions from the UW Proteomics Resource. `[GUI]`
- [PeptideTrade Peptide Molecular Weight Calculator](https://peptidetrade.net/tools/peptide-molecular-weight-calculator) - Calculates neutral molecular formulas, average molar masses and monoisotopic masses for linear peptides. `[GUI]`

### Advanced MS Applications

> Structural and specialized MS techniques: cross-linking (XL-MS), hydrogen-deuterium exchange and covalent footprinting, limited proteolysis and thermal stability (TPP, CETSA), spatial and surface proteomics, and instrument-level tools.

**Cross-linking (XL-MS)**

- [pLink](https://github.com/pFindStudio/pLink3) - Search engine for identifying cross-linked peptides in XL-MS data, from protein complexes to whole proteomes. `[CLI]` `[GUI]` 🪟
- [xiSEARCH](https://www.rappsilberlab.org/software/xisearch/) - Search engine for cross-linked peptides. `[CLI]` `[GUI]`
- [MeroX](https://www.stavrox.com/) - Software for identifying cross-linked peptides from MS-cleavable and non-cleavable cross-linkers. `[CLI]` `[GUI]`
- [Kojak](https://kojak-ms.systemsbiology.net/) - Open-source XL-MS search for cross-linked peptides from cleavable and non-cleavable cross-linkers ([GitHub](https://github.com/mhoopmann/kojak), [paper](https://doi.org/10.1021/acs.jproteome.2c00670)). `[CLI]`
- [XlinkX](https://www.hecklab.com/software/xlinkx/) - Proteome Discoverer node for cleavable and non-cleavable XL-MS analysis from the Heck lab ([paper](https://doi.org/10.1038/ncomms15473)). `[GUI]` 💰 🪟
- [MS Annika](https://github.com/hgb-bin-proteomics/MSAnnika) - Proteome Discoverer node for cleavable and non-cleavable XL-MS searches in MS2 and MS3 spectra ([paper](https://doi.org/10.1021/acs.jproteome.3c00325), [update](https://doi.org/10.1038/s42004-024-01386-x)). `[GUI]` 💰 🪟
- [XNova](https://github.com/xLinkKnight/XNova) - Crosslink search engine built on Sage for whole-proteome XL-MS searches with non-cleavable crosslinkers. `[CLI]` 📦
- [SIM-XL](https://patternlabforproteomics.org/sim-xl/) - PatternLab XL-MS search for chemically cross-linked peptides with spectrum visualization ([paper](https://doi.org/10.1016/j.jprot.2015.01.013)). `[GUI]` 🪟
- [MaXLinker](https://www.yulab.org/resources/MaxLinker/) - MS3-centric search for cleavable cross-linkers (MS2–MS3 XL-MS) ([paper](https://doi.org/10.1074/mcp.TIR119.001847)). `[GUI]`
- [ECL2](https://github.com/fcyu/ECL2) - Exhaustive whole-database XL-MS search with linear computational complexity and multi-thread support, run from the command line on mzXML or MGF files ([ECL2](https://doi.org/10.1021/acs.jproteome.7b00338); [ECL](https://doi.org/10.1186/s12859-016-1073-y)). `[CLI]`
- [XL-MSDigger](https://github.com/Chen-micslab/XL-MSDigger) - Deep learning XL-MS platform (Deep4D-XL retention time, CCS and MS2 prediction) for DDA rescoring of pLink and Scout results and DIA predicted-library analysis ([paper](https://doi.org/10.1038/s41467-026-69489-8)). `[DDA]` `[DIA]` `[CLI]`
- [XL-Ranker](https://github.com/bzhanglab/xlranker) - Parsimony plus XGBoost workflow that resolves ambiguous cross-linked peptide mappings into prioritized PPIs ([preprint](https://doi.org/10.1101/2025.07.18.665625)). `[CLI]` `[API]`
- [xlms (decoy-free FDR)](https://github.com/shawn-peng/xlms) - Decoy-free FDR estimation for XL-MS/MS via mixture modeling of ranked cross-link PSM scores ([paper](https://doi.org/10.1093/bioinformatics/btae233)). `[CLI]`
- [RawVegetable 2.0](https://github.com/loukurt/RawVegetable2) - Windows quality-control software for XL-MS acquisition, with cleavable doublet pair finding, precursor signal ratio histograms and Xrea spectral quality plots ([paper](https://doi.org/10.1021/acs.jproteome.3c00791)). `[GUI]` 🪟
- [xiVIEW](https://www.xiview.org/) - Web tool for visualizing XL-MS cross-link results ([paper](https://doi.org/10.1016/j.jmb.2024.168656)). `[GUI]`
- [ProXL](https://proxl-ms.org/) - Web platform for sharing, quality control and visualization of XL-MS results from any search pipeline ([2016](https://doi.org/10.1021/acs.jproteome.6b00274); [2019 update](https://doi.org/10.1021/acs.jproteome.8b00726)). `[GUI]`
- [XLinkDB](https://xlinkdb.gs.washington.edu/xlinkdb/) - Public database and tools for storing, visualizing and structure-mapping cross-links ([paper](https://doi.org/10.1021/acs.jproteome.2c00109); [earlier paper](https://doi.org/10.1093/bioinformatics/btw232)).
- [DisVis](https://wenmr.science.uu.nl/disvis/) - Tool that explores accessible complex poses consistent with XL-MS or other distance restraints and flags violated links ([GitHub](https://github.com/haddocking/disvis)) ([paper](https://doi.org/10.1093/bioinformatics/btv333)). `[CLI]` `[GUI]` `[API]`

**HDX & covalent footprinting**

- [PyHDX](https://github.com/Jhsmit/PyHDX) - Python package and web app that derives residue-level free energies (ΔG) from HDX-MS data. `[CLI]` `[GUI]` `[API]`
- [DECA](https://github.com/komiveslab/DECA) - Python HDX-MS post-processing with back-exchange correction, overlapping-peptide resolution, ANOVA significance, and uptake and coverage plots, compatible with DynamX data ([paper](https://doi.org/10.1074/mcp.tir119.001731)). `[GUI]` 🪟 🍎
- [Deuteros 2.0](https://github.com/andymlau/Deuteros_2.0) - MATLAB-runtime GUI for Waters DynamX HDX-MS: back-exchange correction, peptide-level stats, Woods/volcano/barcode plots ([paper](https://doi.org/10.1093/bioinformatics/btaa677); [earlier paper](https://doi.org/10.1093/bioinformatics/btz022)); no longer actively maintained. `[GUI]` 🪟 🍎
- [The Deuterium Calculator](https://github.com/OUWuLab/TheDeuteriumCalculator) - Python command-line program that matches peaks in mzML deuterium-labeling files to peptides and writes summary tables and Woods plots ([paper](https://doi.org/10.1021/acs.jproteome.2c00558)). `[CLI]`
- [PepFoot](https://github.com/jbellamycarter/pepfoot) - GUI for semi-automated covalent protein footprinting (carbene and hydroxyl radical labeling) from mz5 and vendor data, with fractional modification and structure mapping ([paper](https://doi.org/10.1021/acs.jproteome.9b00238)). `[GUI]`

**Limited proteolysis & thermal stability**

- [TPP (Thermal Proteome Profiling)](https://bioconductor.org/packages/TPP) - R/Bioconductor package for analyzing thermal proteome profiling experiments across temperature or concentration ranges, including the NPARC model. `[API]`
- [InflectSSP](https://cran.r-project.org/web/packages/InflectSSP/) - R package for melt-curve fitting and melt-shift analysis in cellular thermal shift experiments ([paper](https://doi.org/10.1016/j.mcpro.2023.100630)). `[API]`
- [mineCETSA](https://github.com/nkdailingyun/mineCETSA) - R package for processing and visualizing proteome-wide MS-CETSA target-engagement data. `[API]`
- [CHalf](https://github.com/JC-Price/Chalf_public) - Fits peptide intensities from chemical or thermal denaturation curves to midpoints (C1/2 or Tm) ([paper](https://doi.org/10.1021/acs.jproteome.2c00619)). `[CLI]` `[GUI]` 🪟
- [MSstatsLiP](https://bioconductor.org/packages/MSstatsLiP) - R/Bioconductor package for statistical analysis of limited proteolysis (LiP-MS) experiments at peptide and protein level. `[API]`
- [FLiPPR](https://github.com/FriedLabJHU/FragPipe-Limited-Proteolysis-Processor) - Python package that post-processes FragPipe limited-proteolysis (LiP-MS) results ([paper](https://doi.org/10.1021/acs.jproteome.3c00887)). `[API]` 🎓

**Spatial & surface proteomics**

- [pRoloc](https://bioconductor.org/packages/pRoloc) - R/Bioconductor machine learning and visualization framework for spatial proteomics, with the [pRolocGUI](https://bioconductor.org/packages/pRolocGUI) Shiny app ([paper](https://doi.org/10.1093/bioinformatics/btu013), [MCP](https://doi.org/10.1074/mcp.M113.036350)). `[GUI]` `[API]`
- [PEELing](https://github.com/JaneliaSciComp/peeling/) - Python package and web service for spatially resolved / proximity-labeling proteomics QC, contaminant cutoff, annotation, and visualization ([paper](https://doi.org/10.1093/bioinformatics/btaf439)). `[CLI]` `[GUI]` `[API]`
- [Veneer](https://www.cellsurfer.net/veneer) - Web tool for standardized curation, localization scoring, and reporting of mammalian cell-surface N-glycocapture / µCSC MS datasets ([paper](https://doi.org/10.1021/acs.jproteome.3c00800)). `[GUI]`
- [SurfaceGenie](https://www.cellsurfer.net/surfacegenie) - CellSurfer web app that ranks cell-type-specific surface-marker candidates (GenieScore) from proteomic or transcriptomic abundance tables ([paper](https://doi.org/10.1093/bioinformatics/btaa092)). `[GUI]`
- [SPAT](https://spat.leucegene.ca/) - Surface Protein Annotation Tool that scores proteins for plasma-membrane likelihood from public annotations, to help filter contaminants in surfaceome MS lists ([preprint](https://doi.org/10.1101/2023.07.07.547075)). `[GUI]`
- [OpenDVP](https://github.com/CosciaLab/openDVP) - Open-source deep visual proteomics framework linking imaging (QuPath/Napari/MCMICRO) with SpatialData/AnnData and label-free proteomics ([preprint](https://doi.org/10.1101/2025.07.13.662099)). `[API]`
- [HiTMaP](https://github.com/MASHUOA/HiTMaP) - R package for FDR-controlled peptide mass fingerprinting annotation and spatial visualization of MALDI imaging proteomics data ([paper](https://doi.org/10.1038/s41467-021-23461-w)). `[API]` 📦

**Instrument control & data access**

- [AlphaTims](https://github.com/MannLabs/alphatims) - Python package for fast access and visualization of Bruker timsTOF raw data. `[CLI]` `[GUI]` `[API]`
- [Corona](https://github.com/SchweppeLab/Corona) - Virtual mass spectrometer that replays scans in real time over Thermo IAPI / Helios so developers can build and test real-time MS instrument apps without hardware. `[GUI]` 🪟

> Native and intact-protein MS deconvolution is covered by UniDec under [Top-Down Proteomics](#top-down-proteomics); diaPASEF ion-mobility DIA is supported within [FragPipe](#discovery-proteomics) and [DIA-NN](#dia-tools).

**[&uarr; Back to Contents](#contents)**

## Sample Preparation

_Last Verified: Q4 2026_

> Protocols, method papers, kits, and bench-level resources. Includes [protocols.io](https://protocols.io) entries.

- [protocols.io](https://www.protocols.io/) - Platform for creating, sharing and running step-by-step research protocols.
- [SP3 (Single-Pot Solid-Phase-enhanced Sample Preparation)](https://doi.org/10.1038/s41596-018-0082-x) - Paramagnetic-bead protocol for protein cleanup and digestion across a wide range of input amounts (Hughes et al., 2019, Nature Protocols).
- [FASP (Filter-Aided Sample Preparation)](https://doi.org/10.1038/nmeth.1322) - Method that exchanges detergents for urea on an ultrafiltration device before on-filter digestion (Wisniewski et al., 2009, Nature Methods).
- [S-Trap](https://protifi.com/) - Suspension-trapping spin columns that capture SDS-solubilized proteins for detergent removal and digestion. 💰
- [PreOmics iST](https://www.preomics.com/products/ist) - Cartridge-based kit performing lysis, digestion, and peptide cleanup in a single workflow for bottom-up proteomics. 💰

> Tissue and cell lysis, enrichment, and labeling steps are also handled within the suites under [Discovery Proteomics](#discovery-proteomics); PTM enrichment resources are listed under [Post-Translational Modifications](#post-translational-modifications).

### In Silico Digestion

> Predict cleavage sites and simulate digests to choose proteases and see which peptides a protein yields.

- [PeptideCutter](https://web.expasy.org/peptide_cutter/) - ExPASy web tool that predicts protease and chemical cleavage sites in a protein sequence. `[GUI]`
- [ProteaseGuru](https://github.com/smith-chem-wisc/ProteaseGuru) - In silico digestion tool that compares multiple proteases across protein databases and visualizes peptide-level sequence coverage and uniqueness ([paper](https://doi.org/10.1021/acs.jproteome.0c00954)). `[CLI]` `[GUI]` 🪟
- [Protein Digestion Simulator](https://github.com/PNNL-Comp-Mass-Spec/Protein-Digestion-Simulator) - In silico digestion tool that generates peptide lists and evaluates peptide uniqueness from protein sequences. `[CLI]` `[GUI]` 🪟
- [pepVet](https://github.com/LangeLab/pepVet) - R package that simulates digests with 40 enzyme rules, scores each peptide set for length, coverage, count, hydrophobicity and charge, and ranks enzymes per protein or across a proteome, with Skyline-ready peptide export ([docs](https://langelab.github.io/pepVet/)). `[API]`
- [Rapid Peptides Generator (RPG)](https://gitlab.pasteur.fr/nmaillet/rpg) - Command-line tool that predicts protease cleavage sites with support for multiple enzymes and custom rules. `[CLI]`
- [PTMselect](https://sites.google.com/site/fredsoftwares/products/ptm-select) - Julia script that simulates protease combinations to maximize MS coverage of global or targeted PTM sites ([paper](https://doi.org/10.1038/s41598-019-40873-3)). `[CLI]`
- [DigestedProteinDB](https://github.com/jankod/DigestedProteinDB) - Mass-indexed in silico peptide digest database (Java/RocksDB) with web and REST search by mass or sequence ([portal](https://digestedproteindb.pbf.hr/)). `[CLI]` `[API]`

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Discovery Proteomics

_Last Verified: Q4 2026_

> Shotgun and bottom-up proteomics tools and resources. For intact-protein analysis see [Top-Down Proteomics](#top-down-proteomics); for computational analysis tools see also [Bioinformatics & Computational Tools](#bioinformatics--computational-tools).

&#x1F4D6; _Workflow:_ [Label-Free DDA](workflows/label-free-dda.md)

- [MaxQuant](https://maxquant.org/) - Suite for label-free, SILAC, and isobaric quantification from shotgun data, built on the Andromeda search engine. `[DDA]` `[Label-Free]` `[TMT]` `[SILAC]` `[GUI]` 🐧 🪟
- [FragPipe](https://fragpipe.nesvilab.org/) - Graphical pipeline built on MSFragger for DDA and DIA searches with label-free (IonQuant) and isobaric quantification. `[DDA]` `[DIA]` `[Label-Free]` `[TMT]` `[CLI]` `[GUI]` 🎓 🐧 🪟
- [Proteome Discoverer](https://www.thermofisher.com/us/en/home/industrial/mass-spectrometry/liquid-chromatography-mass-spectrometry-lc-ms/lc-ms-software/multi-omics-data-analysis/proteome-discoverer-software.html) - Thermo platform for identification, quantification and PTM analysis across DDA and DIA data. `[DDA]` `[DIA]` `[Label-Free]` `[TMT]` `[GUI]` 💰 🪟
- [PEAKS Studio](https://www.bioinfor.com/peaks-studio/) - Suite that combines de novo sequencing with database search for DDA and DIA identification and quantification. `[DDA]` `[DIA]` `[GUI]` 💰 🪟
- [Progenesis QI for Proteomics](https://www.waters.com/nextgen/us/en/products/informatics-and-software/mass-spectrometry-software/progenesis-qi-software/progenesis-qi-for-proteomics.html) - Label-free discovery quantification software from Waters for DDA and DIA data. `[DDA]` `[DIA]` `[Label-Free]` `[GUI]` 💰 🪟
- [ProteinPilot](https://sciex.com/products/software/proteinpilot-software) - SCIEX software for protein identification and quantification with the Paragon search engine and Pro Group inference, supporting iTRAQ and MS1 labeling methods ([paper](https://doi.org/10.1074/mcp.T600050-MCP200)). `[DDA]` `[TMT]` `[SILAC]` `[GUI]` 💰 🪟
- [Bruker ProteoScape](https://www.bruker.com/en/products-and-solutions/mass-spectrometry/ms-software/proteoscape.html) - GPU-based real-time database search for timsTOF DDA and DIA PASEF data, with TIMScore rescoring and Spectronaut and DIA-NN modules. `[DDA]` `[DIA]` `[Label-Free]` `[GUI]` 💰
- [Scaffold DDA](https://www.proteomesoftware.com/products/scaffold-dda) - Platform for validating DDA search results and quantifying labeled and label-free data, with Sage or MSFragger search input and Percolator FDR thresholds ([paper](https://doi.org/10.1002/pmic.200900437)). `[DDA]` `[Label-Free]` `[TMT]` `[GUI]` 💰
- [PeptideShaker](https://github.com/compomics/peptide-shaker) - Search-engine-independent platform for interpreting and visualizing identification results from multiple engines. `[DDA]` `[CLI]` `[GUI]`
- [SearchGUI](https://github.com/compomics/searchgui) - Graphical interface to configure and run multiple open-source search engines and de novo tools together, paired with PeptideShaker. `[DDA]` `[CLI]` `[GUI]`
- [AlphaPept](https://github.com/MannLabs/alphapept) - Modular Python framework for DDA analysis with label-free quantification. `[DDA]` `[Label-Free]` `[CLI]` `[GUI]` `[API]` 🪟
- [i2MassChroQ](http://pappso.inrae.fr/en/bioinfo/i2masschroq/) - Open-source DDA desktop suite for identification with X!Tandem, protein inference, and XIC-based label-free quantification with MassChroQ ([paper](https://doi.org/10.1021/acs.jproteome.3c00732)). `[DDA]` `[Label-Free]` `[GUI]` 🐧 🪟
- [PatternLab for Proteomics](https://patternlabforproteomics.org/) - Windows GUI for shotgun proteomics, from database search through differential analysis and visualization, with a de novo similarity search (PepExplorer) ([protocols](https://doi.org/10.1038/s41596-022-00690-x), [PepExplorer](https://doi.org/10.1074/mcp.M113.037002)). `[DDA]` `[GUI]` 🪟
- [DeNovoGUI](https://compomics.github.io/projects/denovogui) - Runs de novo sequencing engines (Novor, PepNovo+, DirecTag, pNovo+) on tandem mass spectra ([paper](https://doi.org/10.1021/pr4008078)). `[DDA]` `[CLI]` `[GUI]`
- [Novor (novor.cloud)](https://novor.cloud/) - Cloud service for de novo peptide sequencing and protein identification from RAW, mzML, MGF and timsTOF .d files ([paper](https://doi.org/10.1007/s13361-015-1204-0)). `[DDA]` `[GUI]` 🎓
- [SequenceAssembler](https://patternlabforproteomics.org/sa/) - Tool that assembles full-length protein sequences from peptide-spectrum match and de novo results, with coverage views for several digests ([paper](https://doi.org/10.1016/j.jprot.2025.105542)). `[GUI]` 🎓

> Search engines that power discovery (MSFragger, Comet, Mascot, Sage, pFind) are listed under [Bioinformatics > Identification](#identification).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Top-Down Proteomics

_Last Verified: Q4 2026_

> Analysis of intact proteins and proteoforms without digestion, preserving PTMs, isoforms, and sequence variants. Complements the peptide-centric workflows under [Discovery Proteomics](#discovery-proteomics), and covers both denatured and native (complex-down) approaches.

**Suites & platforms**

- [TopPIC Suite](https://www.toppic.org/) - Open-source suite (TopFD, TopPIC, TopMG, TopDiff, TopDIA) for proteoform identification, characterization, and quantification from top-down DDA and DIA data, with TopDIA producing pseudo-MS/MS for TopPIC and TopMG ([TopDIA paper](https://doi.org/10.1021/acs.jproteome.4c00293)). `[DDA]` `[DIA]` `[CLI]` `[GUI]`
- [MASH Native](https://labs.wisc.edu/gelab/MASH_Explorer/MASHNativeSoftware.php) - Software for native and denatured top-down proteomics that adds UniDec deconvolution to the MASH Explorer tools ([paper](https://doi.org/10.1093/bioinformatics/btad359)). `[GUI]`
- [TopDownApp](https://github.com/mwalzer/TopDownApp) - Containerized, modular platform for top-down deconvolution, identification, and visualization of Thermo RAW files with FASTA databases ([paper](https://doi.org/10.1002/pmic.202200403)). `[GUI]` 📦
- [TDEase](https://github.com/Computational-TDMS/TDEase) - Top-down framework with TDPipe processing and TDVis and TDVisWeb interactive proteoform visualization ([paper](https://doi.org/10.1002/pmic.70031)). `[GUI]`
- [ProteoCombiner](https://proteocombiner.pasteur.fr/) - Windows GUI that combines bottom-up, middle-down, and top-down search results into a combined score (CombScore) for ranking proteoforms and reviewing PTMs ([paper](https://doi.org/10.1093/bioinformatics/btaa958)). `[GUI]` 🎓 🪟

**Deconvolution & mass assignment**

- [UniDec](https://github.com/michaelmarty/UniDec) - Bayesian deconvolution of intact-mass and ion-mobility spectra for native MS and intact protein analysis. `[CLI]` `[GUI]` `[API]`
- [FLASHDeconv](https://openms.de/documentation/html/TOPP_FLASHDeconv.html) - OpenMS MS1 and MS2 top-down spectral and feature deconvolution with TopPIC-compatible outputs ([paper](https://doi.org/10.1016/j.cels.2020.01.003)). `[CLI]`
- [ESIprot](https://www.nube-gran.de/esiprot/esiprot_form.php) - Assigns charge states and calculates molecular weight from low-resolution ESI protein peak lists of m/z values, through a web form, a Windows program, or Python code ([Codeberg](https://codeberg.org/LabABI/ESIprot); [paper](https://doi.org/10.1002/rcm.4384)). `[GUI]` `[API]`
- [IMTBX + Grppr](https://dmtavt.com/IMTBX/) - GUI toolkit for Waters ion-mobility MS: IMTBX extracts 2D peaks and Grppr groups them into isotopic clusters for monoisotopic peak lists ([paper](https://doi.org/10.1021/acs.analchem.7b04999)). `[GUI]`
- [Theropod](https://github.com/clelandtp/Theropod) - STORI analysis tools for externally collected transients enabling charge-detection / individual-ion proteoform mass spectra ([paper](https://doi.org/10.1021/jasms.5c00328)). `[CLI]`
- [IsoMatchMS](https://github.com/PNNL-HubMAP-Proteoform-Suite/IsoMatchMS) - R package for automated isotope-profile matching and Trelliscope visualization of high-resolution MALDI spectra of intact proteins, peptides, and glycans, with ProForma input from TopPIC, MSPathFinder, and similar tools ([paper](https://doi.org/10.1021/jasms.3c00180)). `[API]`

**Proteoform search**

- [Informed-Proteomics (MSPathFinder)](https://github.com/PNNL-Comp-Mass-Spec/Informed-Proteomics) - Open-source top-down suite with ProMex MS1 feature detection and MSPathFinder proteoform search ([paper](https://doi.org/10.1038/nmeth.4388)). `[CLI]` 🐧 🪟
- [ProSightPD](https://www.proteinaceous.net/prosightpd) - Top-down search nodes for Thermo Proteome Discoverer, with fragment matching for Thermo fragmentation methods, FDR calculation, and label-free proteoform quantitation. `[GUI]` 💰 🪟
- [ProSight Lite / PSLite Online](https://pslite.proteinaceous.net/) - Free fragment matching for one candidate proteoform and its modifications, with P-score and characterization scores, as a web app and a Windows desktop app ([paper](https://doi.org/10.1002/jms.70037)). `[GUI]`
- [TopLib](https://github.com/toppic-suite/toplib) - Builds and searches top-down mass spectral libraries from TopFD and TopPIC results ([paper](https://doi.org/10.1021/acs.analchem.4c06627)). `[CLI]`
- [TopMGFast](https://github.com/Zeirdo/TopMGFast) - Peak-error correction for spectrum-proteoform mass-graph alignment in top-down proteoform identification ([paper](https://doi.org/10.1093/bioinformatics/btae149)). `[CLI]` 🐧
- [TDGC (Top-Down Garbage Collector)](https://patternlabforproteomics.org/tdgc/) - Filters top-down MS/MS spectra to keep high-quality ones for spectral library building and search ([paper](https://doi.org/10.1093/bioinformatics/btz085)). `[GUI]` 🪟
- [TDPortal](https://nrtdp.northwestern.edu/resource-software) - Web front end, by account request, to a top-down search system on Northwestern high-performance computing. `[GUI]`
- [ProSight Annotator](https://prosightannotator.northwestern.edu/) - GUI to curate UniProt XML proteoform databases by adding or removing PTMs, cleavages, and isoforms for ProSight and related searches ([paper](https://doi.org/10.1002/pmic.202100209)). `[GUI]` 🪟
- [Proteoform-predictor](https://github.com/Tao-su/Proteoform-predictor) - Predicts PTM sites for poorly annotated bacterial proteins by sequence homology to expand top-down search databases ([paper](https://doi.org/10.1021/acs.jproteome.4c00943)). `[CLI]`
- [SpectroGene](https://github.com/mikolmogorov/SpectroGene) - Top-down proteogenomic annotation that maps TopPIC proteoforms onto unannotated bacterial genomes to discover and correct gene models ([paper](https://doi.org/10.1021/acs.jproteome.5b00610)). `[CLI]` 🐧

**Fragment analysis & localization**

- [ClipsMS](https://github.com/loolab2020/ClipsMS) - Assigns terminal and internal fragment ions in top-down spectra to localize modifications along the protein sequence. `[GUI]` 🪟
- [TDFragMapper](https://msbio.pasteur.fr/tdfragmapper/) - Maps and compares top-down fragment ions across fragmentation methods and settings to show sequence coverage ([paper](https://doi.org/10.1093/bioinformatics/btab784)). `[GUI]` 🪟
- [Proteo-SAFARI](https://github.com/mblanzillotti/Proteo-SAFARI) - R/Shiny app for m/z-domain fragment-ion assignment from intact-protein MS/MS (including UVPD hydrogen-shift fitting) ([paper](https://doi.org/10.1021/acs.jproteome.4c00607)). `[GUI]`
- [masstodon](https://github.com/MatteoLacki/masstodon) - Python module that assigns peaks and models electron transfer dissociation products in mass spectra ([paper](https://doi.org/10.1021/acs.analchem.8b01479)). `[API]`
- [MS-TAFI](https://github.com/kylejuetten/MS-TAFI) - Python tool for mapping deconvoluted intact-protein MS/MS fragment abundances, including native holo ions and UVPD charge sites ([paper](https://doi.org/10.1021/acs.jproteome.2c00594)). `[GUI]` 🪟

**Quantification**

- [Proteoform Suite](https://github.com/smith-chem-wisc/ProteoformSuite) - Constructs, quantifies, and visualizes intact-mass proteoform families from MS1 data ([paper](https://doi.org/10.1021/acs.jproteome.7b00685); [protocol](https://doi.org/10.1007/978-1-0716-2325-1_7)). `[GUI]` 🪟
- [TopPICR](https://github.com/PNNL-Comp-Mass-Spec/TopPICR) - R package for cross-run label-free proteoform quantification of TopPIC results, with retention-time and mass alignment, clustering, and match-between-runs, exporting Bioconductor MSnSet objects ([paper](https://doi.org/10.1021/acs.jproteome.2c00570)). `[Label-Free]` `[API]`
- [TopMGQuant](https://github.com/Zeirdo/TopMGQuant) - Alignment-graph method that identifies and relatively quantifies multiple proteoforms from one top-down MS/MS spectrum ([paper](https://doi.org/10.1093/bioinformatics/btaf007)). `[CLI]` 🐧
- [FLASHQuant](https://doi.org/10.1021/acs.analchem.4c03117) - OpenMS MS1 label-free quantification for top-down proteoforms that resolves coeluting overlapping signals. `[Label-Free]` `[GUI]`
- [IsoForma](https://github.com/EMSL-Computing/isoforma-lib) - R package for relative quantification and visualization of proteoform positional isomers from MS2 scan data ([paper](https://doi.org/10.1021/acs.jproteome.3c00681)). `[API]`
- [MSModDetector](https://github.com/marjanfaizi/MSModDetector) - Detects and quantifies intact-protein mass shifts from individual-ion MS (I2MS) and infers candidate PTM patterns via linear programming ([paper](https://doi.org/10.1093/bioinformatics/btae335)). `[CLI]`

**Visualization**

- [FLASHApp](http://flashapp.webapps.openms.org/) - Web app for interactive analysis and visualization of top-down proteomics data ([paper](https://doi.org/10.1002/pmic.70042)). `[GUI]`
- [VisioProt-MS](https://masstools.ipbs.fr/mstools/visioprot-ms/) - Web app that plots intact-protein LC-MS data as 2D maps of molecular weight against retention time, with MS/MS identifications overlaid ([GitHub](https://github.com/mlocardpaulet/VisioProt-MS); [paper](https://doi.org/10.1093/bioinformatics/bty680)). `[GUI]`

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Quantitative Proteomics

_Last Verified: Q4 2026_

> Quantification by strategy: label-free, DIA, targeted (SRM/PRM), and label-based (isobaric and SILAC).

&#x1F4D6; _Workflow:_ [Label-Free DDA](workflows/label-free-dda.md) &middot; DIA Analysis _(planned)_

### Label-Free Quantification

> Quantification without isotope labels, from DDA or DIA runs: quantification engines with match-between-runs, MS1 feature detection and retention-time alignment, and protein inference and summarization.

- [MaxQuant](https://maxquant.org/) - See [Discovery Proteomics](#discovery-proteomics).

**Quantification engines**

- [IonQuant](https://github.com/Nesvilab/IonQuant) - Label-free, SILAC and isobaric quantification with match-between-runs and FDR control, used within FragPipe. `[Label-Free]` `[TMT]` `[SILAC]` `[CLI]` 🎓
- [FlashLFQ](https://github.com/smith-chem-wisc/FlashLFQ) - Label-free quantification engine with match-between-runs, usable standalone or within MetaMorpheus. `[Label-Free]` `[CLI]` `[GUI]` 📦 🪟
- [directLFQ](https://github.com/MannLabs/directlfq) - Label-free protein quantification using a ratio-based algorithm. `[Label-Free]` `[CLI]` `[GUI]` `[API]`
- [iq](https://github.com/tvpham/iq) - R/CRAN MaxLFQ (and topN/median-polish/RLM) protein quantification from DIA ion tables (Spectronaut/OpenSWATH/MaxQuant) ([paper](https://doi.org/10.1093/bioinformatics/btz961), [update](https://doi.org/10.1021/acs.jproteome.5c01038)). `[DIA]` `[Label-Free]` `[API]`
- [mokume](https://github.com/bigbio/mokume) - Python library and command-line tool that computes protein abundances (piBAQ, TopN, MaxLFQ, DirectLFQ) from quantms feature tables with SDRF metadata, with normalization and batch correction. `[Label-Free]` `[CLI]` `[API]`
- [IceR](https://github.com/mathiaskalxdorf/IceR) - R/Shiny MaxQuant post-processor for hybrid peptide identity propagation and ion-current requantification to cut missing values in LFQ DDA ([paper](https://doi.org/10.1038/s41467-021-25077-6)). `[DDA]` `[Label-Free]` `[GUI]` `[API]`
- [Quandenser](https://github.com/statisticalbiotechnology/quandenser) - Quantification-first LFQ that clusters MS1 features and MS2 spectra before ID, feeding match-error rates into Triqler; optional [pipeline](https://github.com/statisticalbiotechnology/quandenser-pipeline) ([paper](https://doi.org/10.1038/s41467-020-17037-3)). `[Label-Free]` `[CLI]`
- [Triqler](https://github.com/statisticalbiotechnology/triqler) - Probabilistic model that propagates identification and quantification error into protein-level fold changes. `[Label-Free]` `[CLI]`
- [ProtyQuant](https://codeberg.org/LabABI/MASSyPupX) - TPP pepXML post-processor that uses PIPQ accumulated peptide probabilities for protein inference and label-free quantification, shipped in the MASSyPupX Linux distribution ([paper](https://doi.org/10.1016/j.jprot.2020.103985), [protocol](https://doi.org/10.1007/978-1-0716-5519-1_7)). `[Label-Free]` `[CLI]` `[GUI]` 📦
- [StPeter](http://tools.proteomecenter.org/wiki/index.php?title=Software:StPeter) - Normalized Spectral Index (SIn) label-free quantification from MS/MS identifications within the Trans-Proteomic Pipeline, with StPeter2Matrix for multi-sample matrices ([paper](https://doi.org/10.1021/acs.jproteome.7b00786)). `[Label-Free]` `[CLI]`
- [MS1Probe](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=MS1Probe) - Skyline external tool for high-throughput statistical quantification of MS1 filtering datasets, reporting mean area, CV, fold-change, and q-values, and also DIAprobe for SWATH ([paper](https://doi.org/10.1074/mcp.M112.017707)). `[Label-Free]` `[GUI]` 🪟
- [Alpaca](https://github.com/borfebor/alpaca_proteomics) - Python pipeline for absolute label-free protein abundance mining from unprocessed LFQ tables, including enriched-fraction designs ([paper](https://doi.org/10.1002/pmic.202400417)). `[Label-Free]` `[GUI]` `[API]`

**Features & alignment**

- [biosaur2](https://github.com/markmipt/biosaur2) - Peptide feature detection in LC-MS1 data, packaged on PyPI as `biosaur2` ([paper](https://doi.org/10.1002/rcm.9045)). `[Label-Free]` `[CLI]`
- [DeconTools](https://github.com/PNNL-Comp-Mass-Spec/DeconTools) - PNNL .NET deisotoping and LC-MS feature detection from isotopic signatures ([paper](https://doi.org/10.1186/1471-2105-10-87)). `[CLI]` `[GUI]` 🪟
- [IQMMA](https://github.com/PostoenkoVI/IQMMA) - Mix-and-match MS1 intensity extraction that combines Dinosaur, biosaur2, and OpenMS FeatureFinder for DDA peptide quantitation ([paper](https://doi.org/10.1021/acs.jproteome.3c00075)). `[DDA]` `[Label-Free]` `[CLI]`
- [DeepRTAlign](https://github.com/PHOENIXcenter/deeprtalign) - Deep learning retention-time alignment for large-cohort LC-MS feature matching across monotonic and non-monotonic shifts ([paper](https://doi.org/10.1038/s41467-023-43909-5)). `[Label-Free]` `[CLI]`
- [pyQms](https://github.com/pyQms/pyqms) - Python isotope-pattern matching for accurate MS quantification across labeling strategies and molecule classes, including peptides and beyond; pairs with pymzML and Ursgal ([paper](https://doi.org/10.1074/mcp.M117.068007)). `[API]`

**Protein inference & summarization**

- [gpGrouper](https://github.com/malovannaya-lab/gpgrouper) - Gene-centric peptide-to-protein grouping with weighted shared-peptide iBAQ ([paper](https://doi.org/10.1074/mcp.TIR118.000850); [author fork](https://github.com/asalt/gpgrouper)). `[CLI]`
- [VIQoR](https://bitbucket.org/vtsiamis/viqor/) - Shiny app for visually supervised protein inference and FARMS-weighted protein summarization, run locally or in Docker ([paper](https://doi.org/10.1093/bioinformatics/btac182)). `[GUI]` 📦
- [SEPepQuant](https://github.com/bzhanglab/SEPepQuant) - Graph theory method that quantifies structurally equivalent peptide groups (SEPEPs) for isoform-level characterization in shotgun proteomics ([paper](https://doi.org/10.1038/s41467-023-41558-2)). `[DIA]` `[Label-Free]` `[TMT]` `[CLI]` 🐧 🍎

### DIA Tools

> Software for data-independent acquisition: search and quantification engines, spectral libraries, and run alignment and validation.

**Search & quantification**

- [DIA-NN](https://github.com/vdemichev/DiaNN) - Automated DIA identification and quantification with deep learning; DDA support is in beta. `[DDA]` `[DIA]` `[Label-Free]` `[CLI]` `[GUI]` 🎓 🐧 🪟 ([benchmark](https://doi.org/10.1021/acs.jproteome.1c00490))
- [Spectronaut](https://biognosys.com/software/spectronaut/) - Commercial DIA software for library-based and library-free (directDIA) identification and label-free quantification. `[DIA]` `[Label-Free]` `[CLI]` `[GUI]` 💰 🐧 🪟 ([benchmark](https://doi.org/10.1021/acs.jproteome.1c00490))
- [OpenSWATH](https://openms.de/documentation/html/TOPP_OpenSwathWorkflow.html) - Targeted analysis of DIA and SWATH-MS data within OpenMS. `[DIA]` `[Label-Free]` `[Targeted]` `[CLI]` ([benchmark](https://doi.org/10.1038/nbt.3685))
- [EncyclopeDIA](https://bitbucket.org/searleb/encyclopedia) - Library search engine for DIA using chromatogram and DDA-based spectral libraries, with label-free quantification; its Walnut mode searches FASTA files without a library. `[DIA]` `[Label-Free]` `[CLI]` `[GUI]`
- [DIA-Umpire](https://github.com/Nesvilab/DIA-Umpire) - Untargeted DIA analysis that generates pseudo-MS/MS spectra for database search and quantifies peptides and proteins from them ([paper](https://doi.org/10.1038/nmeth.3255)). `[DIA]` `[Label-Free]` `[CLI]` ([benchmark](https://doi.org/10.1038/nbt.3685))
- [Scaffold DIA](https://www.proteomesoftware.com/products/scaffold-dia) - Commercial software for library-free DIA search and label-free quantification of raw data, with PTM support. `[DIA]` `[Label-Free]` `[GUI]` 💰
- [Pioneer](https://pioneeromics.bio/) - Identifies and quantifies peptides and proteins from DIA and DDA runs with spectrum-centric search of Altimeter/Koina predicted libraries, on a desktop or a cluster ([source](https://github.com/nwamsley1/Pioneer.jl), [preprint](https://doi.org/10.64898/2026.02.16.706201)). `[DDA]` `[DIA]` `[Label-Free]` `[CLI]` `[GUI]` 🎓
- [MuMDIA](https://github.com/CompOmics/MuMDIA) - Rust DIA search engine for Orbitrap, Astral and diaPASEF data, with optional DeepLC, MS2PIP and IM2Deep predictions and target-decoy FDR control. `[DIA]` `[Label-Free]` `[CLI]` `[GUI]`
- [nf-encyclopedia](https://github.com/TalusBio/nf-encyclopedia) - Nextflow pipeline connecting MSConvert, EncyclopeDIA, and MSstats for DIA with or without chromatogram libraries ([paper](https://doi.org/10.1021/acs.jproteome.2c00613)). `[DIA]` `[CLI]` 📦

**Spectral libraries & retention time**

- [Carafe2](https://github.com/Noble-Lab/Carafe) - Deep learning tool that builds experiment-specific in silico spectral libraries by fine-tuning RT, fragment intensity, and (for timsTOF) ion mobility models on DIA data, including native Bruker .d ([preprint](https://doi.org/10.64898/2026.03.27.714846)). `[DIA]` `[CLI]` `[GUI]`
- [DIALib-QC](https://swathatlas.org/DIALibQC.php) - Assesses and repairs DIA/SWATH spectral ion libraries (PeakView, OpenSWATH, Spectronaut, Prosit) ([paper](https://doi.org/10.1038/s41467-020-18901-y)). `[DIA]` `[CLI]` `[GUI]`
- [Calib-RT](https://github.com/chenghui03/Calib_RT) - Peptide retention-time calibration for DIA spectral libraries (PyPI: pycalib-rt) ([paper](https://doi.org/10.1093/bioinformatics/btae417)). `[DIA]` `[API]`
- [specL](https://bioconductor.org/packages/specL) - Bioconductor package that builds MRM spectral assay libraries from BiblioSpec (Spectronaut export) ([paper](https://doi.org/10.1093/bioinformatics/btv105)). `[DIA]` `[Targeted]` `[API]`

**Alignment, validation & benchmarking**

- [msproteomicstools](https://github.com/msproteomicstools/msproteomicstools) - Python toolkit for targeted proteomics, including TRIC multi-run alignment and the TAPIR chromatogram GUI ([TRIC](https://doi.org/10.1038/nmeth.3954)). `[DIA]` `[Targeted]` `[CLI]` `[GUI]` `[API]`
- [DIAlignR](https://github.com/Roestlab/DIAlignR) - R package for retention time alignment across DIA and SWATH runs for consistent quantification ([paper](https://doi.org/10.1074/mcp.TIR118.001132)). `[DIA]` `[API]`
- [SWATHProphet](https://tppms.systemsbiology.net/) - Validates and quantifies SWATH/DIA fragment-ion traces with probabilities and interference removal, as part of the Trans-Proteomic Pipeline ([paper](https://doi.org/10.1074/mcp.O114.044917)). `[DIA]` `[Label-Free]`
- [STAVER](https://github.com/Ran485/STAVER) - Uses standardized reference DIA datasets to reduce non-biological variation and noise in large-scale hybrid spectral-library DIA quantification ([paper](https://doi.org/10.1093/bib/bbae553)). `[DIA]` `[CLI]` `[API]`
- [Disc-Hub](https://github.com/yuyiwen-yiyuwen/Disc_Hub) - Python package for benchmarking DIA target-decoy ML strategies (semi/fully supervised/k-fold × LDA/SVM/XGBoost/MLP) ([paper](https://doi.org/10.1093/bioadv/vbaf232)). `[DIA]` `[API]`

### Targeted / SRM / PRM

> Targeted assays (SRM, MRM, PRM) from design to peak picking, assay quality and limits of quantification, and the repositories that share assays.

**Analysis platforms**

- [Skyline](https://skyline.ms/project/home/software/Skyline/begin.view) - Open-source environment for building and analyzing SRM, PRM, targeted, and DIA assays. `[DIA]` `[Targeted]` `[GUI]` 🪟 ([benchmark](https://doi.org/10.1038/nbt.3685))
- [TomahaqCompanion](https://github.com/CMRose3355/TomahaqCompanion) - Desktop builder and analyzer for TOMAHAQ multiplexed targeted TMT assays ([paper](https://doi.org/10.1021/acs.jproteome.8b00767)). `[TMT]` `[Targeted]` `[GUI]` 🪟

**Assay design**

- [Picky](https://application.posit.mdc-berlin.de/picky) - Online PRM and SRM method designer that picks ProteomeTools peptides, adjusts retention times by calibration, and exports inclusion lists ([paper](https://doi.org/10.1038/nmeth.4607)). `[Targeted]` `[GUI]`
- [Prego](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=Prego) - Skyline external tool that ranks high-responding peptides for SRM using an ANN trained on DIA fragment-ion intensities from equimolar synthetics ([paper](https://doi.org/10.1074/mcp.M115.051300)). `[Targeted]` `[GUI]` 🪟
- [PeptideRanger](https://github.com/rr-2/PeptideRanger) - R package that ranks proteotypic peptides for synthetic/targeted assays via a random-forest detectability model (pre-trained models with optional retraining) ([paper](https://doi.org/10.1021/acs.jproteome.2c00538)). `[Targeted]` `[API]`
- [DIGEST](https://digest.raylab.iiitd.edu.in/) - Web tool for MRM transition and unique-ion-signature design from protein sequences with PTM and interference checks ([preprint](https://doi.org/10.1101/2023.11.27.568790)). `[Targeted]` `[GUI]` 🧪
- [typic](https://github.com/MAS-LNBio/typic) - Perl tool that ranks peptides of a protein from multiple sources for targeted assays ([paper](https://doi.org/10.1021/acs.jproteome.2c00585)). `[Targeted]` `[CLI]` `[GUI]`
- [AlacatDesigner](https://bitbucket.org/mjr129/alacat) - Designs quantotypic peptides and QconCAT/ALACAT concatamer standards for absolute MS protein quantitation ([paper](https://doi.org/10.1021/acs.jproteome.2c00608)). `[Targeted]` `[CLI]` `[GUI]` `[API]`
- [Purple](https://gitlab.com/HartkopfF/Purple) - Picks unique relevant peptides for viral experiments (PyPI/Bioconda `purple-bio`) ([paper](https://doi.org/10.3390/v11060536)). `[Targeted]` `[GUI]` `[API]`
- [BiodiversityPlugin](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=BiodiversityPlugin) - Skyline external tool for pathway-centric browsing of the PNNL Biodiversity Library (~3M peptides / 118 organisms) to import spectra into Skyline ([paper](https://doi.org/10.1007/s13361-016-1448-3)). `[Targeted]` `[GUI]` 🪟
- [Population Variation](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=Population+Variation) - Skyline plugin reporting dbSNP and 1000 Genomes minor allele frequencies for non-synonymous, frame-shift, and stop-gain variants of target peptides ([paper](https://doi.org/10.1021/pr4011052)). `[Targeted]` `[GUI]` 🪟

**Peak picking & signal refinement**

- [Avant-garde](https://github.com/SebVaca/Avant_garde) - Data-driven refinement of DIA and PRM signals by removing interfering transitions and scoring peaks ([paper](https://doi.org/10.1038/s41592-020-00986-4)). `[DIA]` `[Targeted]` `[API]`
- [MsTargetPeaker](https://github.com/chiyang/MsTargetPeaker) - Quality-aware MRM/PRM peak picking via deep reinforcement learning and Monte Carlo tree search, with Skyline-compatible boundaries and diagnostic reports ([paper](https://doi.org/10.1016/j.mcpro.2026.101523)). `[Targeted]` `[CLI]`
- [ProPickML](https://github.com/Ellcoy/ProPickML) - XGBoost peak picking for SRM chromatograms ([paper](https://doi.org/10.1021/acs.jproteome.4c00689)). `[Targeted]` `[CLI]`
- [HeapMS](https://github.com/ccllabe/HeapMS) - Peak picking for Skyline MRM chromatograms with a CoAtNet classifier ([web](http://ccllab.cgu.edu.tw:58132/); [paper](https://doi.org/10.1021/acs.analchem.3c01011)). `[Targeted]` `[CLI]` `[GUI]`
- [PB-Net](https://github.com/miaecle/PB-Net) - Sequential neural network for automatic peak-boundary detection and peak area integration ([paper](https://doi.org/10.1016/j.jprot.2020.103820)). `[Targeted]` `[CLI]`
- [PeakPerformance](https://github.com/JuBiotech/peak-performance) - Bayesian MCMC fitting of chromatographic peak areas with convergence checks and uncertainty quantification ([paper](https://doi.org/10.21105/joss.07313)). `[Targeted]` `[API]`

**Assay quality & limits**

- [QuaSAR](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=QuaSAR) - Skyline external tool for quality control of quantitative MRM-MS assays (CV, calibration, LOD/LOQ) with interference detection ([paper](https://doi.org/10.1186/1471-2105-13-S16-S9)). `[Targeted]` `[GUI]` 🪟
- [loqculate](https://github.com/eneskemalergin/loqculate) - Command-line calculator and Python library for limits of detection and quantitation (LoD/LoQ) from DIA and targeted calibration curves, reading search-engine exports. `[DIA]` `[Targeted]` `[CLI]` `[API]`
- [matrix-matched_calcurves](https://github.com/lindsaypino/matrix-matched_calcurves) - Reference Python implementation of matrix-matched calibration curves for LOD/LOQ figures of merit, fitting piecewise noise, linear, and saturation segments with bootstrapped CV thresholds; the Pino 2020 method ([paper](https://pubmed.ncbi.nlm.nih.gov/32037841/)). `[Targeted]` `[CLI]` 📦

**Assay repositories**

- [Panorama](https://panoramaweb.org/) - Web repository for targeted proteomics data built on Skyline documents. `[Targeted]` `[API]`
- [CPTAC Assay Portal](https://assays.cancer.gov/available_assays) - NCI repository of fit-for-purpose MRM/PRM targeted assays (~3.6k assays / ~1.8k proteins) with characterization data and submission guidance ([paper](https://doi.org/10.1038/nmeth.3002)). `[Targeted]`
- [MRMAssayDB](http://mrmassaydb2.proteomicscentre.com/) - Integrated targeted-assay knowledge base (~1.1M assays / ~61k proteins / 146 organisms) ([paper](https://doi.org/10.1080/14789450.2025.2557023), [PeptideTracker](https://doi.org/10.1002/pmic.201600210)). `[Targeted]` `[API]`

### Label-Based Quantification (TMT, SILAC, iTRAQ)

> Isobaric and metabolic labeling is handled within the major suites; the entries below cover label-specific steps and statistics.

- [MSstatsTMT](https://github.com/Vitek-Lab/MSstatsTMT) - R/Bioconductor package for protein-level statistical analysis of TMT experiments ([paper](https://doi.org/10.1016/j.mcpro.2025.100999)). `[TMT]` `[API]`
- [TMT-Integrator](https://tmt-integrator.nesvilab.org/) - Generates multi-level isobaric quantification reports, distributed with [FragPipe](https://fragpipe.nesvilab.org/). `[TMT]` `[CLI]`
- [isobar](https://bioconductor.org/packages/isobar) - R/Bioconductor iTRAQ/TMT quantification with preprocessing, normalization, and report generation (isobar-PTM module) ([paper](https://doi.org/10.1021/pr1012784), [PTM](https://doi.org/10.1016/j.jprot.2013.02.022)). `[TMT]` `[API]`
- [msTrawler](https://github.com/Calico/msTrawler) - R package for quantification of multiplexed isobaric (TMT) proteomics data that sets reliability thresholds and models signal-dependent heteroskedasticity ([paper](https://doi.org/10.1038/s41592-023-02120-6)). `[TMT]` `[API]`
- [optTMT](https://github.com/mgerault/optTMT) - R/Shiny tool that optimizes TMT channel layouts to minimize reporter-ion interference false positives ([paper](https://doi.org/10.1093/bioadv/vbaf243)). `[TMT]` `[GUI]` `[API]`
- [TurnoveR](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=TurnoveR) - Skyline tool for protein turnover from metabolic labeling, using R scripts to calculate turnover rates ([paper](https://doi.org/10.1021/acs.jproteome.2c00173)). `[GUI]` 🪟
- [DeuteRater](https://github.com/JC-Price/DeuteRater) - Calculates and graphs kinetic curves for proteins and lipids labeled with deuterated water ([DeuteRater-H](https://github.com/JC-Price/DeuteRater-H)) ([paper](https://doi.org/10.1093/bioinformatics/btx009)). `[CLI]` `[GUI]`

> Core TMT and SILAC quantification is also supported by [MaxQuant](#discovery-proteomics) and [FragPipe](#discovery-proteomics).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Post-Translational Modifications

_Last Verified: Q4 2026_

> Tools for any modification first, then tools for one modification type, then databases that span modification types. For unrestricted (open) modification discovery, see also the search engines under [Bioinformatics & Computational Tools](#bioinformatics--computational-tools).

&#x1F4D6; _Guide:_ PTM Analysis Strategy _(planned)_

### General PTM Analysis

> Tools that work for any modification: open-search discovery, site localization, motif and conservation analysis, modification-level quantification and enrichment, and proteolytic processing.

**Open-search discovery**

- [PTM-Shepherd](https://github.com/Nesvilab/PTM-Shepherd) - Characterizes and summarizes PTM profiles from open searches using localization, spectral similarity, retention time, and modification rates. `[CLI]`
- [PTMiner](http://fugroup.amss.ac.cn/software/ptminer/ptminer.html) - Filters, localizes, and Unimod-annotates modifications from open or closed searches (pFind, MSFragger, MaxQuant, and others) with mass-shift FDR and Bayesian site assignment ([paper](https://doi.org/10.1074/mcp.RA118.000812)). `[DDA]` `[GUI]` 🪟
- [OpenSpec](https://github.com/BUAA-LiuLab/OpenSpec) - Windows GUI workflow that deconvolutes Orbitrap Astral DIA into pseudo-MS/MS spectra for DDA open search of unexpected modifications ([paper](https://doi.org/10.1021/acs.analchem.5c03055)). `[DIA]` `[GUI]` 🪟

**Site localization**

- [PTMProphet](https://doi.org/10.1021/acs.jproteome.9b00205) - Localizes modification sites with confidence scores on pepXML results from any search engine, as part of the [Trans-Proteomic Pipeline](#pipelines--frameworks) and FragPipe. `[CLI]`
- [pyAscore](https://github.com/Villen-Lab/pyAscore) - Ascore PTM localization in Cython for mzML and pepXML input, with any user-defined modification mass ([paper](https://doi.org/10.1021/acs.jproteome.2c00194)). `[CLI]` `[API]`
- [Scaffold PTM](https://www.proteomesoftware.com/products/scaffold-ptm) - Commercial GUI for PTM site localization confidence (Ascore), motif and kinase annotation, and modification-site quantification from Scaffold Q+S data ([Ascore](https://doi.org/10.1038/nbt1240)). `[GUI]` 💰

**Motifs & conservation**

- [MoMo (MEME Suite)](https://meme-suite.org/meme/doc/momo.html) - Discovers sequence motifs associated with modification sites, reimplementing motif-x and MoDL with a web server and source code. `[CLI]` `[GUI]` 🎓
- [RoLiM](https://github.com/LangeLab/RoLiM_Standalone) - Unsupervised deconvolution of enriched sequence motifs around modification or protease cleavage sites, matching cleavage motifs to MEROPS; the web server is offline, the standalone version runs locally ([web server code](https://github.com/LangeLab/RoLiM), [paper](https://doi.org/10.1038/s41598-021-01971-3), [protease paper](https://doi.org/10.1021/acs.analchem.1c04937)). `[CLI]`
- [PTMoreR](https://github.com/wangshisheng/PTMoreR) - Motif-window cross-species PTM ortholog mapper for comparative phosphoproteomics, enrichment, and kinase-substrate networks ([paper](https://doi.org/10.1016/j.crmeth.2024.100859)). `[GUI]`
- [FLAMS](https://github.com/hannelorelongin/FLAMS) - Command-line and web tool to check novelty and cross-species conservation of PTM sites against CPLM, dbPTM, and Scop3P at residue resolution ([web](https://www.biw.kuleuven.be/m2s/cmpg/research/CSB/tools/flams/)) ([paper](https://doi.org/10.1093/bioinformatics/btae005)). `[CLI]` `[GUI]`

**Quantification, statistics & enrichment**

- [MSstatsPTM](https://bioconductor.org/packages/MSstatsPTM) - R/Bioconductor package for statistical analysis of PTM-site abundance that adjusts for changes in overall protein levels, supporting DDA, DIA, SRM, and TMT data. `[API]`
- [FLEXIQuant-LF](https://github.com/SteenOmicsLab/FLEXIQuantLF) - RANSAC-based label-free quantification of peptide modification extent from unmodified-peptide intensities without prior knowledge of the PTM type ([paper](https://doi.org/10.7554/eLife.58783)). `[Label-Free]` `[CLI]` `[GUI]`
- [multiFLEX-LF](https://gitlab.com/SteenOmicsLab/multiflex-lf) - Scales FLEXIQuant-LF to discovery label-free/DIA datasets to detect differentially modified precursors and quantify relative PTM stoichiometry in a modification-agnostic way ([GitHub mirror](https://github.com/SteenOmicsLab/multiFLEX-LF); [paper](https://doi.org/10.1021/acs.jproteome.1c00669)). `[DIA]` `[Label-Free]` `[CLI]` `[GUI]`
- [ProteoSushi](https://github.com/HeldLab/ProteoSushi) - GUI that collapses modification-specific peptide tables to annotated PTM sites, with shared-protein assignment, quantity merging, and UniProt features ([paper](https://doi.org/10.1021/acs.jproteome.1c00203)). `[GUI]`
- [ProteoMeter](https://github.com/PNNL-Predictive-Phenomics/ProteoMeter) - Python pipeline that maps multi-PTM and limited-proteolysis (LiP-MS) peptide quantitation to residue and site resolution with abundance correction and unified coordinates. `[API]`
- [PEIMAN2](https://cran.r-project.org/package=PEIMAN2) - R package for UniProt-based PTM singular enrichment (SEA) and protein-set enrichment (PSEA) with matching across protein lists ([paper](https://doi.org/10.1002/pmic.202400238)). `[API]`

**Proteolytic processing**

- [CLIPPER 2.0](https://github.com/UadKLab/CLIPPER-2.0) - Peptide-level annotation and analysis for positional proteomics / degradomics (termini, neo-termini, protease substrates) from Proteome Discoverer, Spectronaut, or FragPipe ([paper](https://doi.org/10.1016/j.mcpro.2024.100781)). `[CLI]` `[API]`
- [PeptideVisualizer](https://github.com/kolocode/Peptide-Visualizer) - Open-source PROTOMAP analysis tool that builds MaxQuant peptographs with UniProt features and a mismatch factor to flag proteolytic events ([paper](https://doi.org/10.1021/acs.jproteome.5c01209)). `[GUI]`

> Unrestricted modification discovery is provided by [MSFragger](#identification), [pFind](#identification) (Open-pFind), and [MetaMorpheus](#pipelines--frameworks).

### Phosphoproteomics

> Phosphorylation-specific tools: site localization and rescoring, analysis apps, kinase-activity inference, and phosphosite atlases.

**Localization & rescoring**

- [onsite](https://github.com/bigbio/onsite) - Python package for phosphosite localization using AScore, PhosphoRS, and LuciPHOr2/pyLucXor, with alanine-decoy false localization rate estimation; integrated with quantms ([preprint](https://doi.org/10.64898/2026.07.08.737157)). `[CLI]` `[API]`
- [DeepRescore2](https://github.com/bzhanglab/DeepRescore2) - Deep learning RT and fragment-intensity prediction workflow that rescores PSMs and improves phosphosite localization in shotgun phosphoproteomics ([paper](https://doi.org/10.1016/j.mcpro.2023.100707)). `[CLI]`
- [DeepMS2-phospho](https://github.com/lmsac/DeepMS2-phospho) - Deep learning prediction of phosphopeptide fragment spectra for spectral matching-based site localization. `[CLI]`
- [PhosSight](https://github.com/YiCITI/PhosSight) - Deep learning phosphoproteomics framework (PhosDetect BiGRU detectability) for DDA rescoring and site localization, and DIA library pruning ([paper](https://doi.org/10.1002/advs.75856)). `[CLI]`
- [InstaNovo-P](https://github.com/instadeepai/InstaNovo-P) - Phosphorylation-specialized InstaNovo de novo sequencer for phosphopeptide identification and site localization beyond database search ([paper](https://doi.org/10.1038/s41467-026-75138-x)). `[CLI]` `[API]`

**Analysis apps**

- [Phospho-Analyst](https://analyst-suites.org/apps/phospho-analyst/) - Shiny app for differential analysis of MaxQuant phosphoproteomics, with optional total-proteome normalization of phospho changes (LFQ-Analyst sibling) ([paper](https://doi.org/10.1021/acs.jproteome.3c00186)). `[GUI]`
- [PhosMap](https://github.com/liuzan-info/PhosMap) - Interactive platform for quantitative phosphoproteomics (QC, DE, kinase activity, motifs, survival) from MaxQuant, Spectronaut, and DIA-NN ([paper](https://doi.org/10.1016/j.compbiomed.2024.108391)). `[GUI]` `[API]` 📦
- [Phosphomatics](https://phosphomatics.com/) - Web suite for global MS phosphoproteomics with kinase-substrate networks, pathways, limma statistics, MaxQuant and FragPipe import, and Kinase Library updates ([paper](https://doi.org/10.1093/bioinformatics/btaa916)). `[GUI]`
- [RokaiXplorer](https://rokai.io/explorer/) - Interactive web/Shiny tool for proteomics and phosphoproteomics (DE, kinase inference via RoKAI, enrichment, deployable data browsers) ([paper](https://doi.org/10.1093/bioadv/vbae077)). `[GUI]`
- [ProteoViz](https://github.com/ByrumLab/ProteoViz) - Runs a MaxQuant phosphoproteomics workflow (protein-normalized phospho limma, motifs, PTMsig and EGSEA) in an interactive Shiny dashboard ([paper](https://doi.org/10.1039/c9mo00149b)). `[GUI]`
- [sitereport (msproteomics)](https://github.com/tvpham/msproteomics) - MaxLFQ site- and peptide-level reporting from DIA-NN/Spectronaut phosphoproteomics outputs ([paper](https://doi.org/10.1093/bioinformatics/btae432)). `[DIA]` `[Label-Free]` `[CLI]` `[API]`

**Kinase activity & signaling**

- [KSEA App](https://github.com/casecpb/KSEA) - Shiny web app for Kinase-Substrate Enrichment Analysis to infer changes in kinase activity from phosphoproteomics data. `[GUI]` 🎓
- [KEA3](https://maayanlab.cloud/kea3/) - Web tool inferring upstream kinases whose putative substrates are enriched in a query protein or phosphoprotein list. `[GUI]` `[API]`
- [PTM-SEA](https://github.com/broadinstitute/ssGSEA2.0) - PTM Signature Enrichment Analysis that scores site-level signatures from the PTMsigDB database. `[CLI]`
- [GPS 6.0](http://gps.biocuckoo.cn/) - Kinase-specific phosphorylation-site predictor (~577 models covering ~44k kinases in 185 species) with multi-resource result annotation ([paper](https://doi.org/10.1093/nar/gkad383)). `[GUI]`
- [SELPHI 2.0](https://selphi2.com/) - Web tool for phosphoproteomics analysis with ML kinase-substrate predictions and context-specific network fitting ([paper](https://doi.org/10.1016/j.mcpro.2025.100994)). `[GUI]`
- [PTMNavigator](https://www.proteomicsdb.org/analytics/ptmNavigator) - ProteomicsDB interactive viewer that overlays differential PTM (esp. phosphoproteomics) data on pathway diagrams with kinase and pathway enrichment ([paper](https://doi.org/10.1038/s41467-024-55533-y)). `[GUI]`
- [phuEGO](https://github.com/haoqichen20/phuego) - Network propagation with ego-network decomposition to reconstruct small active signaling modules from phosphoproteomics ([paper](https://doi.org/10.1016/j.mcpro.2024.100771)). `[CLI]` `[API]`
- [PhosFate](http://phosfate.com/) - Browser and profiler for human conditional phosphoregulation that infers kinase and complex activity from quantitative phosphoproteomics ([paper](https://doi.org/10.15252/msb.20167295)). `[GUI]`

**Phosphosite atlases**

- [PhosphoSitePlus](https://www.phosphosite.org/) - See [PTM Knowledge Bases](#ptm-knowledge-bases).
- [EPSD 2.0](http://epsd.biocuckoo.cn/) - Eukaryotic phosphorylation site database with functional annotations and phosphopeptide provenance ([paper](https://doi.org/10.1093/gpbjnl/qzaf057)).
- [Scop3P](https://iomics.ugent.be/scop3p) - Human phosphosites in structural and biophysical context (UniProt, PDB, reprocessed PRIDE) with REST API and Python client ([paper](https://doi.org/10.1021/acs.jproteome.0c00306)). `[API]`
- [Phosphopedia](https://phosphopedia.gs.washington.edu/PhosphoproteomicsAssay/) - Human phosphosite/phosphopeptide atlas (~109k sites) with plug-and-play PRM assay design for targeted phosphoproteomics ([paper](https://doi.org/10.1038/nmeth.3811)). `[Targeted]`
- [PhosphoDB](https://phosphodb.hecklab.com/) - Heck-lab multi-protease human phosphopeptide atlas (~26k sites) for choosing protease/fragmentation and inspecting spectra for targeted or shotgun phosphoproteomics ([paper](https://doi.org/10.1016/j.celrep.2015.05.029)).
- [Nphos](http://www.bio-add.org/Nphos/) - Database and predictor of protein N-phosphorylation (pHis/pLys/pArg) ([paper](https://doi.org/10.1093/gpbjnl/qzae032)). `[GUI]`

### Glycoproteomics

> Glycopeptide search and false discovery rate control, oxonium-ion and DIA workflows, quantification and analysis, and glycan and glycosite knowledge bases.

**Search & FDR**

- [pGlyco3](https://github.com/pFindStudio/pGlyco3) - Search engine for intact N- and O-glycopeptides and modified glycans with separate peptide and glycan FDR control. `[CLI]` `[GUI]`
- [Byonic](https://www.proteinmetrics.com/products/byonic) - Commercial search engine for peptide, protein, and glycopeptide identification supporting wide PTM searches. `[GUI]` 💰
- [MS-Decipher](https://github.com/DICP-1809/MS-Decipher) - Cross-platform Java search engine with an O-Search mode for intact O-glycopeptides, plus general peptide search ([paper](https://doi.org/10.1093/bioinformatics/btac014)). `[GUI]`
- [StrucGP](https://github.com/Sun-GlycoLab/StrucGP) - Database-independent search engine for structural interpretation of N-glycans on intact glycopeptides. `[GUI]` 🪟
- [GlycReSoft](https://github.com/mobiusklein/glycresoft) - Command-line search engine for glycomics and glycoproteomics LC-MS/MS data. `[CLI]`
- [GlycoPAT](https://www.virtualglycome.org/glycopat) - MATLAB toolbox for shotgun N-/O-glycoproteomics (CID/HCD/ETD) with Ensemble Score ranking and decoy-based FDR ([paper](https://doi.org/10.1074/mcp.m117.068239)). `[GUI]` `[API]`
- [NovoGlyco](https://sourceforge.net/projects/novoglycox/) - Untargeted prokaryotic glycoproteomics platform combining oxonium discovery, sequence-tag matching, and mass-offset binning from shotgun proteomics data ([preprint](https://doi.org/10.64898/2026.04.15.718822)). `[GUI]`
- [MoFi](https://github.com/cdl-biosimilars/mofi) - Annotates intact glycoprotein mass spectra by combining intact-protein and glycopeptide-level data ([paper](https://doi.org/10.1021/acs.analchem.8b00019)). `[CLI]` `[GUI]`

**Oxonium ions & glyco-DIA**

- [GlyCounter](https://github.com/riley-research/GlyCounter) - Windows GUI that extracts oxonium, Y-type, and custom glycan ions from Thermo .raw/mzML without requiring glycopeptide IDs ([paper](https://doi.org/10.1016/j.mcpro.2025.101085)). `[GUI]` 🪟
- [OxoniumBrowserX](https://sourceforge.net/projects/oxoniumbrowserx/) - Browser for oxonium-ion discovery in proteomics data ([preprint](https://doi.org/10.64898/2026.04.15.718822)). `[GUI]`
- [DeepGlyco](https://github.com/yyi17/DeepGlyco) - Deep learning prediction of intact-glycopeptide MS/MS (and iRT) for DIA spectral libraries and GPSM rescoring ([paper](https://doi.org/10.1038/s41467-024-46771-1)). `[DIA]` `[CLI]`
- [Glyco-DIA](https://github.com/ZiluYe/Glyco-DIA) - In silico-boosted O-glycopeptide spectral libraries for quantitative DIA O-glycoproteomics (~2k glycoproteins / ~11k sequences) ([paper](https://doi.org/10.1038/s41592-019-0504-x)). `[DIA]`
- [GproDIA](https://github.com/lmsac/GproDIA) - DIA intact glycopeptide pipeline with 2D FDR and glycoform inference (OpenSWATH-oriented) ([paper](https://doi.org/10.1038/s41467-021-26246-3)). `[DIA]` `[CLI]`
- [DIALib](https://github.com/bschulzlab/DIALib) - Theoretical PeakView ion libraries for peptides and glycopeptides, covering b/y, Y-type, and oxonium ions, without prior DDA IDs ([paper](https://doi.org/10.1039/c9mo00125e)). `[DIA]` `[GUI]` 🪟

**Quantification & analysis**

- [pGlycoQuant](https://github.com/Power-Quant/pGlycoQuant) - Quantification tool for intact glycopeptides that works with pGlyco3 and other search results. `[GUI]` 🪟
- [LaCyTools](https://github.com/Tarskin/LaCyTools) - Targeted LC-MS glycopeptide alignment, calibration, and relative quantitation with quality control ([paper](https://doi.org/10.1021/acs.jproteome.6b00171)).
- [GRable](https://glycosmos.org/grable) - Browser tool for MS1-based Glyco-RIDGE site-specific glycoform analysis with parallel clustering and MS2 confidence scoring ([paper](https://doi.org/10.1016/j.mcpro.2024.100833)). `[GUI]`
- [GlycoDiveR](https://github.com/riley-research/GlycoDiveR) - Modular R framework that imports FragPipe, Byonic, pGlyco, Perseus, and MSstats glycoproteomics outputs into 22 publication-ready visualizations ([paper](https://doi.org/10.1021/acsmeasuresciau.6c00077)). `[API]`
- [glycoTraitR](https://github.com/matsui-lab/glycoTraitR) - R package that converts pGlyco3 and Glyco-Decipher GPSMs into composition and structural glycan traits (site and protein SummarizedExperiment) for differential analysis ([preprint](https://doi.org/10.64898/2025.12.16.694754)). `[API]` 🧪
- [StrucGAP](https://github.com/Sun-GlycoLab/StrucGAP) - Python platform for downstream structural and site-specific glycoproteomics analysis, covering preprocessing, quantification, network visualization, and annotation across multiple search engines. `[API]`
- [GP-Plotter](https://github.com/DICP-1809/GP-Plotter) - Visualization of proteomics and glycoproteomics mass spectrometry data ([paper](https://doi.org/10.1093/gpbjnl/qzae069)).
- [GlycoSiteAlign](https://glycoproteome.expasy.org/glycositealign/) - Aligns amino acid contexts around glycosylation sites filtered by glycan structural features (e.g. fucosylation) using UniCarbKB/UniProt ([paper](https://doi.org/10.1021/acs.jproteome.6b00481)). `[GUI]`
- [glypy](https://github.com/mobiusklein/glypy) - Python library for reading, writing, and manipulating glycan structures and compositions, with GlyTouCan and UniCarbKB API access ([paper](https://doi.org/10.1021/acs.jproteome.9b00367)). `[API]`

**Knowledge bases & site prediction**

- [GlyGen](https://www.glygen.org/) - Integrated knowledge base unifying glycan, glycoprotein, and glycosylation data from multiple sources. `[API]`
- [GlyConnect](https://glyconnect.expasy.org/) - Database of glycosylation sites, glycan structures, and associated proteins on the SIB ExPASy portal. `[API]`
- [GlyTouCan](https://glytoucan.org/) - International glycan structure repository that assigns globally unique accession numbers to registered glycans. `[API]`
- [GlyCosmos](https://glycosmos.org/) - Glycoscience portal integrating glycan structures, glycogenes, glycoproteins, pathways, and related repositories ([paper](https://doi.org/10.1007/s00216-024-05692-0)). `[API]`
- [UniCarbKB](https://unicarbkb-glycostore.gitbook.io/data) - Curated glycoproteomics knowledge base of experimentally determined glycan structures linked to glycoproteins and sites ([paper](https://doi.org/10.1093/nar/gkt1128)).
- [GlyComb](https://glycomb.glycosmos.org/) - Glycoconjugate repository of glycopeptide and glycoprotein sets with GlyTouCan glycans, linked to GlyCosmos and GlycoPOST ([paper](https://doi.org/10.1016/j.jbc.2023.105624)).
- [N-GlycositeAtlas](http://nglycositeatlas.biomarkercenter.org/) - Curated MS map of human N-glycosites from de-glycosylated peptides across tissues and fluids ([paper](https://doi.org/10.1186/s12014-019-9254-0)).
- [GlycoDomainViewer](https://glycodomain.glycomics.ku.dk/) - Interactive map of experimental and predicted glycosites (N-/O-GalNAc/O-Man/O-Xyl/O-GlcNAc and more) onto protein domains and PTM context ([paper](https://doi.org/10.1093/glycob/cwx104)).
- [DQGlyco explorer](https://apps.embl.de/glycoapp/) - Interactive browser for deep quantitative N-glycoproteomics mouse and human datasets from the DQGlyco study ([paper](https://doi.org/10.1038/s41594-025-01485-w)).
- [O-GlcNAcAtlas](https://oglcnac.org/atlas/) - Curated database of experimentally identified protein O-GlcNAc sites with site-specific quantification across species and conditions ([paper](https://doi.org/10.1016/j.jmb.2025.169033)).
- [NetOGlyc 4.0](https://services.healthtech.dtu.dk/services/NetOGlyc-4.0/) - Predicts mucin-type O-GalNAc glycosylation sites in mammalian proteins; trained on SimpleCell ETD glycoproteomics ([paper](https://doi.org/10.1038/emboj.2013.79)). `[GUI]`

> Glyco workflows are also built into [FragPipe](#discovery-proteomics) (MSFragger-Glyco) and [MetaMorpheus](#pipelines--frameworks) (O-Pair Search).

### Other Modification Types

> Tools and databases for a single modification type other than phosphorylation and glycosylation.

**Ubiquitin**

- [UbiBrowser](http://ubibrowser.bio-it.cn/ubibrowser_v30/) - Known and predicted E3 ligase and DUB-substrate interactions across 39 eukaryotes (about 4k and 1k curated, plus about 2.2M scored predictions) ([paper](https://doi.org/10.1093/nar/gkab962)). `[API]`

**Histones & methylation**

- [EpiProfile 2.0](https://github.com/zfyuan/EpiProfile2.0_Family) - MATLAB platform for histone PTM quantification from DDA and DIA LC-MS/MS, with isobaric-peptide discrimination, RT prediction, and mutation and acylation support ([paper](https://doi.org/10.1021/acs.jproteome.8b00133)). `[DDA]` `[DIA]` `[API]` 💰 🪟
- [PTMViz](https://github.com/ByrumLab/PTMViz) - R/Shiny tool for differential analysis and interactive visualization of MS histone PTM and protein abundance data (volcano, heatmaps, bar charts) ([paper](https://doi.org/10.1186/s12859-021-04166-9)). `[GUI]`
- [hmSEEKER](https://bitbucket.org/2020-methylproteome-project/hmseeker/src/master/) - Finds heavy-methyl SILAC (hmSILAC) light and heavy methyl-peptide doublets ([paper](https://doi.org/10.1002/pmic.201800300), [ProMetheusDB](https://doi.org/10.1016/j.mcpro.2022.100243)). `[SILAC]` `[GUI]`

**Cysteine & redox**

- [CysNet](https://github.com/JamesCobley/CysNet) - Infers cysteine redox proteoform (oxiform) constraints from bottom-up redox MS site marginals with optional copy-number scaling ([preprint](https://doi.org/10.64898/2026.07.06.736853)). `[CLI]` `[GUI]` `[API]`
- [CysDB](https://backuslab.shinyapps.io/cysdb/) - Curated human cysteine chemoproteomics atlas with ligandability, reactivity, and disease annotations ([paper](https://doi.org/10.1016/j.chembiol.2023.04.004)).

**Acylation & lipidation**

- [GPS-PAIL 2.0](http://pail.biocuckoo.org/online.php) - HAT-specific lysine acetylation site predictor for seven acetyltransferases (CREBBP, EP300, HAT1, KAT2A/2B/5/8) with online and local Java packages ([paper](https://doi.org/10.1038/srep39787)). `[GUI]`
- [SwissPalm](https://swisspalm.org/) - Curated S-palmitoylation knowledge base integrating MS palmitoyl-proteomes and literature sites across species, with proteome comparison and ortholog views ([paper](https://doi.org/10.1007/978-1-4939-9532-5_16)).
- [SVMyr](https://busca.biocomp.unibo.it/lipipred/) - Web predictor of co-translational and (metazoan) post-translational G-myristoylation sites, including caspase-exposed internal glycines ([paper](https://doi.org/10.1016/j.jmb.2022.167605)). `[GUI]`

**Deamidation**

- [rDeamidation](https://github.com/tsutatsuta/rdeamidation) - R port of MaxQuant evidence-based N/Q deamidation rate calculation with bootstrap confidence intervals, for paleoproteomics and sample QC. `[CLI]`

### PTM Knowledge Bases

> Databases that span modification types; alphabetical. Databases for one modification type sit with that type.

- [dbPTM](https://biomics.lab.nycu.edu.tw/dbPTM/) - Integrated database of experimentally verified and predicted PTM sites with functional and structural annotation.
- [FAT-PTM](https://fat-ptm.tinnguyen-lab.com/) - Arabidopsis MS PTM database with protein networks, quantitative phosphosite views, and pathway mapping ([paper](https://doi.org/10.1111/tpj.14372)).
- [iProteinDB](https://www.flyrnai.org/tools/iproteindb/web/) - Integrative Drosophila PTM/phosphoproteome resource across six species with conserved-site prioritization and ortholog comparison ([paper](https://doi.org/10.1534/g3.118.200637)). `[API]`
- [iPTMnet](https://research.bioinformatics.udel.edu/iptmnet/) - Bioinformatics resource integrating PTM sites, modifying enzymes, and substrate relationships for systems biology. `[API]` 🎓
- [PhosphoSitePlus](https://www.phosphosite.org/) - Curated knowledge base of experimentally observed phosphorylation, acetylation, ubiquitination, and methylation sites in human, mouse, and rat. 🎓
- [Plant PTM Viewer](https://www.psb.ugent.be/webtools/ptm-viewer/) - Central resource for plant PTMs with protein and PTM search, PTM BLAST, and protein-list enrichment ([paper](https://doi.org/10.1093/jxb/erae270)).
- [ProteomeScout](https://proteomescout.research.virginia.edu/) - PTM and protein viewer with KSTAR kinase-activity plotting ([paper](https://doi.org/10.1093/nar/gku1154), [web API](https://doi.org/10.1371/journal.pone.0144692), [KSTAR](https://doi.org/10.1038/s41467-022-32017-5)). `[API]`
- [qPTM](https://qptm.omicsbio.info/) - Knowledge base of quantitative PTM dynamics from published MS proteomics studies, covering twelve modification types across thousands of conditions.
- [Unimod](https://www.unimod.org/modifications_list.php) - Reference of protein modifications and their mass shifts for mass spectrometry, maintained with HUPO-PSI ([downloads](https://www.unimod.org/downloads.html)).
- [VPTMdb](http://vptmdb.com:8787/VPTMdb/) - Viral and infected-host PTM database (about 1.2k viral sites across eight modification types, plus host PTMs) with VPTMpre phosphorylation prediction ([paper](https://doi.org/10.1093/bib/bbaa251)).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Single-Cell Proteomics

_Last Verified: Q4 2026_

> Tools and resources for single-cell and low-input proteomics. Entries require documentation and at least one published use case.

&#x1F4D6; _Guide:_ Single-Cell Best Practices _(planned)_

- [scp](https://bioconductor.org/packages/scp) - R/Bioconductor package for processing and analyzing MS-based single-cell proteomics data, built on QFeatures ([paper](https://doi.org/10.1186/s13059-025-03713-4)). `[API]`
- [SCeptre](https://github.com/bfurtwa/SCeptre) - Python package that extends Scanpy to analyze multiplexed single-cell proteomics data from Proteome Discoverer output. `[TMT]` `[API]`
- [scpdata](https://bioconductor.org/packages/scpdata) - R/Bioconductor data package distributing standardized, annotated mass spectrometry single-cell proteomics datasets formatted with the scp structure. `[API]`
- [DART-ID](https://github.com/SlavovLab/DART-ID) - Bayesian retention-time alignment that updates peptide-spectrum match confidence in low-input and single-cell samples, adding data points at 1% FDR ([paper](https://doi.org/10.1371/journal.pcbi.1007082)). `[CLI]`
- [DIDAR](https://github.com/orsburn/DIDARSCPQC) - Scores TMT reporter ions in multiplexed single-cell MS/MS and filters spectra and runs before search ([paper](https://doi.org/10.1021/jasms.3c00238)). `[TMT]` `[GUI]`
- [DeepSCP](https://github.com/XuejiangGuo/DeepSCP) - Deep learning framework that adds predicted RT and fragment-intensity features to boost peptide/protein IDs in multiplexed single-cell proteomics ([paper](https://doi.org/10.1093/bib/bbac214)). `[CLI]`
- [NIFty](https://github.com/PayneLab/nifty) - Top-scoring-pairs classifier that handles missing values without imputation, for cell annotation from proteomics data ([preprint](https://doi.org/10.64898/2026.03.06.710179)). `[CLI]` 🧪
- [SoftHybrid](https://github.com/YixinShiProteomics/softHybridImpute) - R package that imputes missing values for single-cell and low-input proteomics by weighting Random Forest and MinProb estimates ([preprint](https://doi.org/10.64898/2026.01.13.699212)). `[API]` 🧪
- [SCP Viz](https://github.com/OrsburnLab-Pitt/SCPViz) - GUI for per-protein plots and subpopulation contrasts in single-cell proteomics tables from FragPipe, DIA-NN, Proteome Discoverer, or Spectronaut ([preprint](https://doi.org/10.1101/2023.08.29.555397)). `[GUI]` 🧪
- [SCP resources (Slavov Lab)](https://scp.slavovlab.net/) - Community hub for single-cell proteomics methods, protocols, datasets, and reporting guidelines.

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Bioinformatics & Computational Tools

_Last Verified: Q4 2026_

> Computational tools for proteomics data analysis, organized by function. Interface and data-type tags help you find what works with your data and setup.

&#x1F4D6; _Workflow:_ [Label-Free DDA](workflows/label-free-dda.md)

**Essential tools** (see full entries in the relevant sections):

- [MaxQuant](https://maxquant.org/) - See [Discovery Proteomics](#discovery-proteomics).
- [MSFragger](https://msfragger.nesvilab.org/) - See [Identification](#identification).
- [DIA-NN](https://github.com/vdemichev/DiaNN) - See [DIA Tools](#dia-tools).

<details>
<summary><b>Sub-section index</b> (click to expand)</summary>
<br>

| Sub-section                                                          | What it covers                                                    |
| -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [Data Formats & Conversion](#data-formats--conversion)               | Vendor-file converters, format libraries, validators, compression |
| [Identification](#identification)                                    | Search preparation, database and open search, rescoring and FDR   |
| [Statistical Analysis](#statistical-analysis)                        | Normalization, differential abundance, analysis packages and apps |
| [Enrichment & Networks](#enrichment--networks)                       | Enrichment tests, interaction and pathway networks                |
| [Interaction Proteomics](#interaction-proteomics)                    | AP-MS scoring, contaminant filtering, co-fractionation            |
| [Sequence Annotation & Prediction](#sequence-annotation--prediction) | Domains, signal peptides, localization, pI, function              |
| [Visualization](#visualization)                                      | Spectrum viewers, sequence and PTM maps, result plots             |
| [Quality Control](#quality-control)                                  | Instrument performance, contamination, spectrum and result QC     |
| [Pipelines & Frameworks](#pipelines--frameworks)                     | Frameworks, suites, and the libraries they build on               |
| [Cloud & HPC](#cloud--hpc)                                           | Nextflow, Snakemake, WDL and Galaxy pipelines                     |

</details>

### Data Formats & Conversion

> Getting data into open formats and checking it: vendor-file converters, libraries that read and write mzML and related formats, validators, and compression.

**Converters**

- [ProteoWizard](https://proteowizard.org/) - Libraries and tools, including msconvert, for converting and processing raw vendor data; vendor raw access runs on Windows. `[CLI]` `[GUI]` `[API]` 🪟
- [ThermoRawFileParser](https://github.com/compomics/ThermoRawFileParser) - Cross-platform converter from Thermo RAW files to mzML, MGF and Parquet ([paper](https://doi.org/10.1021/acs.jproteome.9b00328)). `[CLI]`
- [TIMSconvert](https://github.com/gtluu/timsconvert) - Converts Bruker timsTOF TDF, TSF and BAF data to mzML or imzML while keeping trapped ion mobility data ([paper](https://doi.org/10.1093/bioinformatics/btac419)). `[CLI]` `[GUI]` 📦 🐧 🪟
- [MZA](https://github.com/PNNL-m-q/mza) - Converter from Agilent, Bruker TIMS, Thermo and mzML multidimensional MS data into a simple HDF5 layout that Python and R scripts read ([paper](https://doi.org/10.1021/acs.jproteome.2c00313)). `[CLI]`

**Readers, writers & libraries**

- [mzR](https://bioconductor.org/packages/mzR) - Bioconductor API to mzML, mzXML, mzIdentML and netCDF files, backed by a subset of the ProteoWizard library. `[API]`
- [psims](https://github.com/mobiusklein/psims) - Declarative Python writer for HUPO-PSI mzML and mzIdentML files, with controlled-vocabulary handling ([paper](https://doi.org/10.1074/mcp.RP118.001070)). `[API]`
- [psm_utils](https://github.com/compomics/psm_utils) - Reads, writes and converts peptide-spectrum match files from many search engines ([paper](https://doi.org/10.1021/acs.jproteome.2c00609)). `[CLI]` `[GUI]` `[API]`
- [multiplierz](https://github.com/BlaisProteomics/multiplierz) - Python library and mzDesktop GUI for reading native vendor MS files and scripting search and quantification workflows, with Windows vendor DLL access for Thermo files ([paper](https://doi.org/10.1002/pmic.201700091)). `[GUI]` `[API]` 🪟
- [zmz](https://github.com/eneskemalergin/zmz) - Zig library that streams, indexes and writes mzML 1.0 and 1.1 in flat memory, decoding zlib and MS-Numpress arrays and keeping every controlled-vocabulary parameter as written. `[API]`

**Validation & comparison**

- [mzValidate](https://github.com/eneskemalergin/mzValidate) - Native mzML validator that checks XML syntax, structure, binary arrays, index offsets, controlled-vocabulary terms and references in one streaming pass, with text or JSON reports. `[CLI]`
- [mzDiff](https://github.com/eneskemalergin/mzDiff) - Compares two mzML files by content rather than bytes: pairs spectra in any order, ignores converter bookkeeping, and grades each difference as critical, major or minor, with an HTML diff view. `[CLI]`

**Compression & archive formats**

- [Toffee](https://bitbucket.org/cmriprocan/toffee) - ProCan format for DIA/SWATH data with m/z-RT random access ([paper](https://doi.org/10.1038/s41598-020-65015-y)). `[DIA]` `[CLI]` `[API]`
- [mzarc](https://github.com/eneskemalergin/mzarc) - Research compression codec that archives mzML losslessly byte for byte, or with bounded lossy m/z and intensity quantization; its archive format is still in development. `[CLI]` 🧪

### Identification

> Peptide identification from MS/MS spectra: search preparation, database search, open and spectral-library search, and rescoring with false discovery rate control.

**Search preparation**

- [Param-Medic](https://crux.ms/commands/param-medic.html) - Infers optimal precursor and fragment mass tolerances and common modifications from spectrum pairs without a prior search, as a [Crux](#identification) subcommand ([paper](https://doi.org/10.1021/acs.jproteome.7b00028), [mods](https://doi.org/10.1021/acs.jproteome.8b00954)). `[DDA]` `[CLI]`
- [QuickSearchProt](https://github.com/barsnes-group/QuickSearchProt) - Tool that auto-selects Sage and X!Tandem search parameters from a representative MGF subset and exports SearchGUI-compatible `.par` files ([paper](https://doi.org/10.1021/acs.jproteome.5c00641)). `[DDA]` `[CLI]`
- [ProtGraph](https://github.com/mpc-bioinformatics/ProtGraph) - Builds UniProt feature graphs (isoforms/variants/cleavage) and exports precursor-specific FASTA to expand MS peptide search space ([paper](https://doi.org/10.1093/bib/bbae671)). `[CLI]` `[API]`
- [DecoyPYrat](https://github.com/wtsi-proteomics/DecoyPYrat) - Hybrid reverse+shuffle decoy FASTA generator that minimizes shared target-decoy peptides; useful for large/proteogenomic search spaces ([paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC4941923/), [Sanger](https://www.sanger.ac.uk/tool/decoypyrat/)). `[CLI]`
- [SPROUTS_DB](https://doi.org/10.1002/pmic.70128) - Contaminant FASTA (~1,288 FBS/serum and lab proteins) for secretome and extracellular-vesicle searches.
- [DC-MAPP](https://vit.ac.in/DC-MAPP/) - Standalone software that builds viewable theoretical precursor and fragment m/z databases from user sequences for bottom-up, top-down, and middle-down proteomics ([paper](https://doi.org/10.1021/jasms.3c00030)). `[GUI]` 🪟
- [falcon](https://github.com/bittremieuxlab/falcon) - Large-scale MS/MS spectrum clustering by pairwise cosine distance within charge and m/z batches, followed by hierarchical clustering (PyPI `falcon-ms`) ([paper](https://doi.org/10.1002/rcm.9153)). `[DDA]` `[CLI]` `[API]` 🐧 🍎
- [msCRUSH](https://github.com/COL-IU/msCRUSH) - Multithreaded C++ MS/MS clustering with locality-sensitive hashing and consensus spectra to speed up database search ([paper](https://doi.org/10.1021/acs.jproteome.8b00448)). `[DDA]` `[CLI]`

**Database search engines**

- [MSFragger](https://msfragger.nesvilab.org/) - Fragment-ion indexing database search engine for closed and open (mass-tolerant) peptide identification, also available as [Proteome Discoverer nodes](https://github.com/Nesvilab/PD-Nodes) with Philosopher/PeptideProphet ([PD-node paper](https://doi.org/10.1021/acs.jproteome.2c00485)). `[DDA]` `[DIA]` `[CLI]` 🎓
- [Comet](https://uwpr.github.io/Comet/) - Open-source tandem mass spectrometry database search engine derived from the SEQUEST algorithm. `[DDA]` `[CLI]`
- [Mascot](https://www.matrixscience.com/) - Probability-based peptide and protein identification search engine, with Mascot Distiller for MS1 quantification ([paper](https://doi.org/10.1002/(SICI)1522-2683(19991201)20:18%3C3551::AID-ELPS3551%3E3.0.CO;2-2)). `[DDA]` `[GUI]` 💰
- [MS-GF+](https://github.com/MSGFPlus/msgfplus) - Database search engine that uses a generating-function scoring approach and supports many instrument types and fragmentation methods. `[DDA]` `[CLI]`
- [Sage](https://github.com/lazear/sage) - Cross-platform Rust search engine with built-in quantification, rescoring, and FDR control ([paper](https://doi.org/10.1021/acs.jproteome.3c00486)). `[DDA]` `[DIA]` `[Label-Free]` `[TMT]` `[CLI]`
- [X!Tandem](https://www.thegpm.org/TANDEM/) - Open-source peptide search engine that reports expectation values for DDA spectra ([paper](https://doi.org/10.1093/bioinformatics/bth092)). `[DDA]` `[CLI]`
- [MS Amanda](https://github.com/hgb-bin-proteomics/MSAmanda) - Peptide search engine for high-resolution DDA MS/MS, with a standalone version, Proteome Discoverer nodes, optional Percolator, and SearchGUI support ([paper](https://doi.org/10.1021/acs.jproteome.3c00785)). `[DDA]` `[CLI]`
- [pFind](https://github.com/pFindStudio/pFind3) - Open-search engine (Open-pFind) for peptide identification, including unanticipated and unexpected modifications ([portal](https://pfind.ict.ac.cn/)). `[DDA]` `[GUI]` 🪟
- [Crux](https://crux.ms/) - Cross-platform toolkit bundling the Tide search engine, Percolator, and label-free quantification ([toolkit](https://doi.org/10.1021/acs.jproteome.2c00615), [Tide 2025](https://doi.org/10.1021/acs.jproteome.5c00297)). `[DDA]` `[Label-Free]` `[CLI]`
- [MetaMorpheus](https://github.com/smith-chem-wisc/MetaMorpheus) - See [Pipelines & Frameworks](#pipelines--frameworks).
- [IdentiPy](https://github.com/levitsky/identipy) - Extensible Python shotgun search engine (X!Tandem-like scoring with autotune) plus optional IdentiPy Server web UI ([paper](https://doi.org/10.1021/acs.jproteome.7b00640)). `[DDA]` `[CLI]` `[GUI]`
- [Pepid](https://github.com/lemieux-lab/pepid) - Modular research-oriented peptide search engine with staged, modifiable scoring for integrating deep-learning identification methods ([preprint](https://doi.org/10.1101/2023.10.30.564469)). `[DDA]` `[CLI]` `[API]`
- [Dear-PSM](https://github.com/jianweishuai/Dear-PSM) - Deep learning search engine for full-database PSM matching without precursor mass filtering ([paper](https://doi.org/10.1002/smmd.20240014)). `[DDA]` `[CLI]`
- [SpeCollate](https://github.com/pcdslab/SpeCollate) - Deep cross-modal similarity network that embeds spectra and peptides into a shared space for GPU k-NN peptide deduction (PyPI `specollate`, [site](https://pcdslab.github.io/specollate-page/)) ([paper](https://doi.org/10.1371/journal.pone.0259349)). `[DDA]` `[CLI]` 🎓 🐧
- [RAId](https://www.ncbi.nlm.nih.gov/CBBresearch/Yu/raid/) - NCBI web suite for MS/MS peptide ID with spectrum-specific P/E-values across RAId/XCorr/Hyperscore/Kscore and SAP/PTM knowledge databases ([paper](https://doi.org/10.1002/pmic.201800367)). `[DDA]` `[GUI]`
- [CharmeRT](https://ms.imp.ac.at/?action=charmert) - Proteome Discoverer node workflow that runs a chimeric MS Amanda second search and Elutator validation for multi-peptide PSMs ([paper](https://doi.org/10.1021/acs.jproteome.7b00836)). `[DDA]` `[GUI]` 💰 🪟
- [Bolt](http://www.optystech.com/bolt.html) - Commercial cloud peptide search (via Pinnacle GUI) for very large proteoform/mutation databases ([paper](https://doi.org/10.1007/s13361-019-02306-3)). `[DDA]` `[GUI]` 💰
- [THE GPM](https://www.thegpm.org/) - Community portal for X!Tandem-based proteomics search and validation, with links to the GPMDB repository.

**Open, spectral-library & specialized search**

- [ANN-SoLo](https://github.com/bittremieuxlab/ANN-SoLo) - Approximate nearest-neighbor spectral library search optimized for open modification searching ([paper](https://doi.org/10.1021/acs.jproteome.2c00616)). `[DDA]` `[CLI]` 🐧 🍎
- [MS Ana](https://ms.imp.ac.at/?action=ms-ana) - Spectral library search engine for DDA with built-in decoy-library FDR; Proteome Discoverer node and CLI ([paper](https://doi.org/10.1021/acs.jproteome.2c00658)). `[DDA]` `[CLI]` `[GUI]` 🪟
- [PIPI](https://github.com/fcyu/PIPI) - Open-search engine that encodes peptides and spectra for PTM-invariant retrieval, then localizes modifications by dynamic programming ([paper](https://doi.org/10.1021/acs.jproteome.6b00485)). `[DDA]` `[CLI]`
- [MSAndrea](https://github.com/hgb-bin-proteomics/MSAndrea) - Open modification search engine that resolves combinations of up to four Unimod modifications with site assignments at the PSM level using MS Amanda scoring ([preprint](https://doi.org/10.64898/2026.03.27.714851)). `[DDA]` `[CLI]` 🧪
- [ionbot](https://ionbot.cloud/) - CompOmics cloud open-modification search that scores PSMs with MS2PIP intensity and DeepLC retention-time features ([preprint](https://doi.org/10.1101/2021.07.02.450686)). `[DDA]` `[GUI]` 🧪
- [ReCom](https://github.com/CNIC-Proteomics/ReCom) - Comet-based semi-supervised ultra-tolerant open search that rescores modified-peptide candidates using Unimod delta-mass priors ([paper](https://doi.org/10.1016/j.jprot.2023.104968)). `[DDA]` `[CLI]`
- [deTELpy](https://git.mpi-cbg.de/tothpetroczylab/detelpy) - Python pipeline (MSFragger open search) to detect amino-acid substitutions and estimate translation-error rates from MS datasets ([paper](https://doi.org/10.1093/bioinformatics/btae424)). `[API]`
- [SpecPeptidOMS](https://github.com/bibs-lab/SpecPeptidOMS) - Java tool that aligns MS/MS spectra to a proteome for proteomics and peptidomics identification ([paper](https://doi.org/10.1021/acs.jproteome.4c00870)). `[DDA]` `[CLI]` `[GUI]`
- [HyPep](https://github.com/LingjunLiResearch/HyPep-v1.0) - Identifies neuropeptides by sequence-homology search of de novo peptides from PEAKS, TopFD or MS2 files against curated neuropeptide databases ([paper](https://doi.org/10.1021/acs.jproteome.2c00597)). `[GUI]` 🪟

**Rescoring & FDR**

- [Percolator](http://percolator.ms/) - Semi-supervised post-processor that rescores peptide-spectrum matches and controls FDR. `[CLI]`
- [mokapot](https://github.com/wfondrie/mokapot) - Flexible Python reimplementation of the Percolator rescoring algorithm. `[CLI]` `[API]`
- [PeptideForest](https://github.com/peptideforest/peptideForest) - Semi-supervised random-forest rescoring that integrates PSMs from multiple DDA search engines ([paper](https://doi.org/10.1021/acs.jproteome.4c00686)). `[DDA]` `[CLI]`
- [Scavager](https://github.com/markmipt/scavager) - CatBoost gradient-boosting post-search validation for pepXML/mzIdentML from IdentiPy, X!Tandem, Comet, MSFragger, MS-GF+, and Morpheus ([paper](https://doi.org/10.1002/pmic.201800280)). `[DDA]` `[CLI]`
- [MSnID](https://bioconductor.org/packages/MSnID) - R/Bioconductor package that collates mzIdentML and text identifications and filters them to maximize identifications under a set FDR ([paper](https://doi.org/10.1002/pmic.201200096)). `[DDA]` `[API]`
- [UniScore](https://github.com/jPOST-tools/UniScorePrograms20241016) - Product-ion annotation score for DDA PSMs with target-decoy FDR, used in jPOST reanalysis ([paper](https://doi.org/10.1016/j.mcpro.2025.101010)). `[DDA]`
- [Tesorai Search](https://console.tesorai.com/) - Cloud deep-learning PSM scoring from full spectra and peptide sequences without Percolator/decoy-trained rescoring ([preprint](https://doi.org/10.1101/2024.08.19.606805)). `[GUI]` 🎓
- [Grape-Pi](https://github.com/FDUguchunhui/GrapePi) - Graph neural network that uses PPI message passing to improve protein-level identification calls from MS pipeline scores ([paper](https://doi.org/10.1093/bioadv/vbaf095)). `[CLI]`

### Statistical Analysis

> Statistics on quantified peptides and proteins: preprocessing, differential abundance, specialized designs, and the packages and apps that run whole analyses.

**Normalization, missing values & batch effects**

- [NormalyzerDE](https://bioconductor.org/packages/NormalyzerDE/) - Bioconductor package and web tool that screens LC-MS normalization methods, including time-segmented normalization, and runs limma or ANOVA differential expression ([paper](https://doi.org/10.1021/acs.jproteome.8b00523)). `[GUI]` `[API]`
- [RobNorm](https://github.com/mwgrassgreen/RobNorm) - Model-based robust normalization for high-throughput MS proteomics expression matrices ([paper](https://doi.org/10.1093/bioinformatics/btaa904)). `[API]`
- [CONSTANd](https://bioconductor.org/packages/CONSTANd/) - Bioconductor matrix-raking normalization for intensity matrices ([paper](https://doi.org/10.1074/mcp.M115.056911)). `[API]`
- [MAP / zMAP](https://github.com/guixiuqi/zMAP) - Python scripts that make isobaric-label (TMT/iTRAQ) intensities comparable across runs with a variance-stabilizing z-transform; the hosted web app is offline ([MAP paper](https://doi.org/10.1038/s41421-019-0107-9), [zMAP paper](https://doi.org/10.1186/s13059-024-03382-9)). `[TMT]` `[CLI]`
- [msImpute](https://bioconductor.org/packages/msImpute/) - Bioconductor imputation for label-free peptide intensities: low-rank imputation for missing-at-random data, barycenter imputation for missing-not-at-random data, and peptide identity propagation ([paper](https://doi.org/10.1016/j.mcpro.2023.100558)). `[Label-Free]` `[API]`
- [OptiMissP](https://github.com/Angelicapesca/OptiMissP) - Shiny dashboard to explore DIA missingness, compare imputation methods, and set missingness thresholds with density and TDA views ([hosted app](https://optimiss.shinyapps.io/OptiMissApp/), [paper](https://doi.org/10.1371/journal.pone.0249771)). `[DIA]` `[GUI]`
- [PEPerMINT](https://github.com/DILiS-lab/pepermint) - Graph neural network for peptide-level MS abundance imputation using peptide–protein graphs and sequence embeddings, with uncertainty estimates ([paper](https://doi.org/10.1093/bioinformatics/btae389)). `[CLI]`
- [SoftHybrid](https://github.com/YixinShiProteomics/softHybridImpute) - See [Single-Cell Proteomics](#single-cell-proteomics).
- [HarmonizR](https://github.com/HSU-HPC/HarmonizR) - R package for batch-effect correction across independent proteomics datasets; it splits the matrix into overlapping sub-matrices so ComBat or limma runs despite missing values, then reassembles the result ([paper](https://doi.org/10.1038/s41467-022-31007-x)). `[API]`
- [HarmonizePy](https://github.com/LangeLab/HarmonizePy) - Python batch-effect correction for omics matrices with missing values, using ComBat or limma without an R runtime and checked against R reference outputs. `[CLI]` `[API]` 🧪
- [BIRCH](https://github.com/csmc-vaneykjlab/birch) - Shiny app and command-line workflow for diagnosing and correcting batch effects in bottom-up MS proteomics, with ComBat and LOESS correction ([paper](https://doi.org/10.1021/acs.jproteome.2c00671)). `[CLI]` `[GUI]`
- [omicsGMF](https://bioconductor.org/packages/omicsGMF) - Bioconductor matrix-factorization toolkit for dimensionality reduction, covariate-based batch correction, and missing-value imputation of omics matrices, including proteomics ([paper](https://doi.org/10.1038/s41467-026-73402-8)). `[API]`
- [OBC (Omics Batch Correct)](https://zhljude.shinyapps.io/OBC-app/) - Web app for MS proteomics and metabolomics preprocessing and batch correction, with QC by PCA, UMAP, and PVCA plus differential-molecule checks ([paper](https://doi.org/10.1093/gpbjnl/qzag033)). `[GUI]`
- [BatchServer](https://lifeinfor.shinyapps.io/batchserver/) - R/Shiny web server for batch-effect evaluation, visualization, and correction of omics data, with PVCA and UMAP checks and autoComBat correction ([GitHub](https://github.com/zhutiansheng/BatchServer), [guomics site](https://www.guomics.com/BatchServer/), [paper](https://doi.org/10.1021/acs.jproteome.0c00488)). `[GUI]`
- [statTarget](https://bioconductor.org/packages/statTarget) - Bioconductor package with a graphical interface for QC-based random-forest signal drift correction (QC-RFSC) and statistics on multi-batch metabolomics and proteomics data ([paper](https://doi.org/10.1016/j.aca.2018.08.002)). `[GUI]` `[API]`

**Differential abundance**

- [MSstats](https://msstats.org/) - R/Bioconductor package for statistical relative quantification across label-free, DIA, and labeled experiments ([paper](https://doi.org/10.1093/bioinformatics/btu305)). `[API]`
- [limma](https://bioconductor.org/packages/limma) - Linear-models package for differential expression, originally developed for microarrays and applicable to proteomics intensity data. `[API]`
- [DEqMS](https://bioconductor.org/packages/DEqMS) - Differential expression analysis that models PSM-count-dependent variance in quantitative proteomics. `[API]`
- [msqrob2](https://bioconductor.org/packages/msqrob2) - Bioconductor package for robust peptide and protein linear mixed models in differential abundance, with a hurdle workflow for missing data ([paper](https://doi.org/10.1074/mcp.M115.055897), [TMT](https://doi.org/10.1016/j.mcpro.2025.101002)). `[API]`
- [proDA](https://bioconductor.org/packages/proDA/) - Differential abundance analysis with a probabilistic dropout model that handles missing values without imputation ([GitHub](https://github.com/const-ae/proDA); [preprint](https://doi.org/10.1101/661496)). `[Label-Free]` `[API]`
- [MSstatsWeightedSummary](https://github.com/Vitek-Lab/MSstatsWeightedSummary) - R package for weighted protein-level summarization of shared-peptide clusters, compatible with MSstatsTMT ([paper](https://doi.org/10.1093/bioinformatics/btaf046)). `[TMT]` `[API]`
- [PolySTest](https://bioconductor.org/packages/PolySTest/) - Bioconductor package for differential testing that combines limma and related tests with a missingness-aware test ([paper](https://doi.org/10.1074/mcp.RA119.001777)). `[GUI]` `[API]`
- [LimROTS](https://bioconductor.org/packages/LimROTS) - Bioconductor hybrid of limma empirical Bayes and ROTS reproducibility-optimized ranking for differential abundance in MS proteomics ([paper](https://doi.org/10.1093/bioinformatics/btaf570)). `[API]`
- [MS-EmpiRe](https://github.com/zimmerlab/MS-EmpiRe) - R package for calling differentially expressed proteins; it weighs peptide fold changes by dataset-specific, intensity-dependent empirical noise distributions ([paper](https://doi.org/10.1074/mcp.RA119.001509)). `[API]`
- [PBLMM / mssuite](https://github.com/klannk/mssuite) - Peptide-based linear mixed models for differential expression, as a Python package (mssuite) for Proteome Discoverer PSM and peptide tables, mainly TMT ([paper](https://doi.org/10.1002/jcb.30225)). `[TMT]` `[API]`
- [seaMass](https://github.com/biospi/seaMass) - R suite for Bayesian, uncertainty-aware protein quantification and normalization, with MCMCglmm differential expression across label-free, SILAC, TMT, and DIA inputs ([paper](https://doi.org/10.1007/978-1-0716-1967-4_8)). `[API]`
- [PepSetTest](https://bioconductor.org/packages/PepSetTest) - Bioconductor package for peptide-set differential expression, testing coordinated peptide changes within each protein without first aggregating peptides to protein abundances ([paper](https://doi.org/10.1093/bioinformatics/btae270)). `[API]`
- [msmsTests](https://bioconductor.org/packages/msmsTests) - Bioconductor spectral-count differential expression with Poisson and quasi-likelihood GLMs, edgeR, and an optional effect-size post-filter ([paper](https://doi.org/10.1016/j.jprot.2013.05.030)). `[Label-Free]` `[API]`
- [msmsEDA](https://bioconductor.org/packages/msmsEDA) - Bioconductor exploratory data analysis for spectral-count matrices, including batch-effect checks; companion to msmsTests ([paper](https://doi.org/10.1016/j.jprot.2012.05.005)). `[Label-Free]` `[API]`
- [EBprotV2](https://github.com/cssblab/EBprot) - Perseus plugin for differential abundance from peptide ratios in labeling experiments, using a semi-parametric model ([V2](https://doi.org/10.1021/acs.jproteome.8b00483); [v1](https://doi.org/10.1002/pmic.201400620)). `[GUI]` 🪟
- [msqrob2PTM](https://github.com/statOmics/msqrob2PTMpaper) - R workflow, with vignettes, that applies msqrob2 models to PTM-level differential abundance and differential PTM usage relative to the parent protein ([paper](https://doi.org/10.1016/j.mcpro.2023.100708)). `[API]`
- [MetaMSD](https://github.com/soyoungryu/MetaMSD) - R script run from the command line that meta-analyzes differential protein results across multiple MS experiments ([paper](https://doi.org/10.7717/peerj.6699)). `[CLI]`

**Specialized designs**

- [MSstatsResponse](https://bioconductor.org/packages/MSstatsResponse/) - Dose-response modeling for chemoproteomics data that detects drug-protein interactions and estimates IC50 values. `[API]`
- [CurveCurator](https://github.com/kusterlab/curve_curator) - Classifies high-throughput dose-response curves with a recalibrated F-statistic and target-decoy FDR, with an interactive local dashboard ([paper](https://doi.org/10.1038/s41467-023-43696-z)). `[CLI]` `[GUI]`
- [XINA](https://bioconductor.org/packages/XINA/) - Bioconductor package for clustering and STRING and KEGG network analysis of multiplexed isobaric (TMT) proteomics kinetics across conditions ([paper](https://doi.org/10.1021/acs.jproteome.8b00615)). `[TMT]` `[API]`
- [QuEStVar](https://github.com/eneskemalergin/QuEStVar) - Python package for paired difference and equivalence testing of proteomics feature tables, pairing a t-test with a TOST equivalence test, with CV filtering, multiple-testing correction, and power analysis ([paper](https://doi.org/10.1021/acs.jproteome.4c00131)). `[CLI]` `[API]`
- [ProteoForge](https://github.com/eneskemalergin/ProteoForge) - Python package for differential proteoform discovery in bottom-up proteomics, grouping peptides that diverge from their protein into proteoform units using robust regression and Ward clustering ([paper](https://doi.org/10.1021/acs.jproteome.5c01235)). `[API]`
- [PROTRIDER](https://github.com/gagneurlab/PROTRIDER) - Autoencoder for protein abundance outlier calling from MS proteomics matrices, with Student-t residuals ([paper](https://doi.org/10.1093/bioinformatics/btaf628)). `[CLI]` `[API]`
- [blacksheepr](https://bioconductor.org/packages/blacksheepr/) - Bioconductor package for nonparametric outlier analysis between two groups, for example in phosphoproteomics or transcriptomics data ([paper](https://doi.org/10.1021/acs.jproteome.1c00190)). `[API]`
- [RAPDOR](https://github.com/domonik/RAPDOR) - Python package with a Dash app for ANOSIM tests of protein redistribution profiles between conditions, using a probability distance ([paper](https://doi.org/10.1038/s41467-025-64086-7)). `[GUI]` `[API]`
- [vsclust](https://bioconductor.org/packages/vsclust) - Bioconductor package for variance-sensitive clustering of replicated omics features ([paper](https://doi.org/10.1093/bioinformatics/bty224)). `[API]`
- [ProteoMixture](https://lmdomics.org/ProteoMixture/) - Shiny cell-type deconvolution of bulk tissue MS proteomics into tumor, stroma, and immune scores using optimized protein signatures (HGSOC-focused) ([paper](https://doi.org/10.1016/j.isci.2024.109198)). `[GUI]`
- [MetaMass](https://github.com/stuchly/MetaMass) - R package for meta-analysis of MS subcellular proteomics data ([paper](https://doi.org/10.1038/nmeth.3967)). `[API]`
- [OMEx (Omics Molecule Extractor)](https://mdoa-tools.bi.denbi.de/omex/home) - Web app for selecting small multi-marker biomarker panels from large omics matrices via diagonal LDA with filter/wrapper feature selection ([paper](https://doi.org/10.1021/acs.jproteome.5c00176)). `[GUI]`

**Analysis packages**

- [prolfqua](https://github.com/fgcz/prolfqua) - FGCZ R package for proteomics differential expression, covering QC, normalization, aggregation, modeling, and sample-size estimation; reports are generated with the companion [prolfquapp](https://github.com/prolfqua/prolfquapp) ([paper](https://doi.org/10.1021/acs.jproteome.2c00441)). `[API]`
- [prolfquapp](https://github.com/prolfqua/prolfquapp) - Command-line interface to [prolfqua](#statistical-analysis) for differential expression and QC reports from DIA-NN, MaxQuant, FragPipe, and Spectronaut outputs ([paper](https://doi.org/10.1021/acs.jproteome.4c00911)). `[CLI]` 📦
- [protti](https://cran.r-project.org/package=protti) - R package for quality control and analysis of bottom-up and LiP-MS data, working with output from Spectronaut, MaxQuant, and Proteome Discoverer ([paper](https://doi.org/10.1093/bioadv/vbab041)). `[API]`
- [pmartR](https://github.com/pmartR/pmartR) - R/CRAN package for QC, normalization, exploratory analysis, and statistics on MS proteomics, also for lipidomics and metabolomics ([paper](https://doi.org/10.1021/acs.jproteome.2c00610)). `[API]`
- [proteoDA](https://github.com/ByrumLab/proteoDA) - R package for quality control, normalization, and limma differential expression of proteomics data ([paper](https://doi.org/10.21105/joss.05184)). `[API]`
- [MS-DAP](https://github.com/ftwkoopmans/msdap) - R package for downstream label-free proteomics analysis that standardizes filtering, normalization and differential expression across MaxQuant, DIA-NN, FragPipe and Spectronaut outputs ([paper](https://doi.org/10.1021/acs.jproteome.2c00513)). `[API]` 📦
- [AlphaPeptStats](https://github.com/MannLabs/alphapeptstats) - Python package (PyPI `alphastats`) for downstream statistics and visualization of quantitative proteomics results ([paper](https://doi.org/10.1093/bioinformatics/btad461)). `[CLI]` `[GUI]` `[API]`
- [Autoprot](https://github.com/ag-warscheid/autoprot) - Python package for quantitative proteomics downstream analysis that bridges R statistics and interactive Plotly visualization in Jupyter ([preprint](https://doi.org/10.1101/2024.01.18.571429)). `[API]`
- [PaDuA](https://github.com/mfitzp/padua) - Python library for scriptable MaxQuant (phospho)proteomics post-processing in the spirit of Perseus, with filtering, normalization, and annotation ([paper](https://doi.org/10.1021/acs.jproteome.8b00576)). `[API]`
- [einprot](https://github.com/fmicompbio/einprot) - R package for reproducible quality control, differential expression, and reports on MaxQuant and FragPipe label-free data and Proteome Discoverer TMT data ([paper](https://doi.org/10.21105/joss.05750)). `[Label-Free]` `[TMT]` `[API]`
- [DEprot](https://github.com/sebastian-gregoricchio/DEprot) - R package for normalization, imputation, and differential expression of label-free proteomics data ([paper](https://doi.org/10.1093/nargab/lqag015)). `[Label-Free]` `[API]`
- [ProtE](https://github.com/theomargel/ProtE/) - R package that runs QC, imputation, pairwise differential expression, and plots on label-free MaxQuant, DIA-NN, and Proteome Discoverer tables ([paper](https://doi.org/10.1002/prca.70037)). `[Label-Free]` `[API]`
- [DiaReport](https://github.com/Gevaert-Lab/diareport) - R package for differential expression of DIA-NN output with MSqRob2 or QFeatures, producing reproducible Quarto HTML reports for protein- and precursor-level designs. `[DIA]` `[API]`
- [SpectroPipeR](https://github.com/stemicha/SpectroPipeR) - R package for post-Spectronaut DIA analysis: normalization, MaxLFQ or iBAQ quantification, ROPECA statistics, and interactive HTML reports ([paper](https://doi.org/10.1093/bioinformatics/btaf086)). `[DIA]` `[CLI]` `[GUI]` `[API]`
- [obaDIA](https://github.com/yjthu/obaDIA) - One-step Perl/R/Python pipeline for DIA (or DDA/TMT/LFQ) abundance matrices through DE, annotation, and enrichment with interactive KEGG HTML ([paper](https://doi.org/10.1093/bioinformatics/btaa893)). `[DIA]` `[CLI]` 🎓 📦
- [QuickProt](https://github.com/OmarArias-Gaguancela/QuickProt) - Google Colab notebooks for downstream QC, statistics, and visualization of DIA-NN and Skyline PRM result tables ([paper](https://doi.org/10.1002/pmic.70038)). `[DIA]` `[Targeted]` `[API]`

**Analysis apps**

- [Perseus](https://maxquant.org/perseus/) - Graphical platform for downstream statistical analysis of proteomics matrices. `[GUI]` 🪟
- [MSstatsShiny](https://github.com/Vitek-Lab/MSstatsShiny) - Point-and-click Shiny GUI for the MSstats family that exports an R script reproducing each analysis ([hosted app](https://msstatsshiny.com/)) ([paper](https://doi.org/10.1021/acs.jproteome.2c00603)). `[GUI]`
- [LFQ-Analyst](https://analyst-suites.org/apps/lfq-analyst/) - Web tool for differential expression and visualization of MaxQuant label-free proteinGroups tables, with volcano, PCA, and heatmap views ([paper](https://doi.org/10.1021/acs.jproteome.9b00496)). `[Label-Free]` `[GUI]`
- [FragPipe-Analyst](http://fragpipe-analyst.nesvilab.org/) - Web app for downstream differential expression and visualization of FragPipe label-free, TMT, and DIA results at protein, peptide, and site level, with a companion R package ([paper](https://doi.org/10.1021/acs.jproteome.4c00294)). `[DIA]` `[Label-Free]` `[TMT]` `[GUI]` `[API]`
- [Prostar](https://www.prostar-proteomics.org/) - Bioconductor Shiny GUI over DAPAR for label-free proteomics QC, normalization, imputation, aggregation, and FDR-controlled DE ([paper](https://doi.org/10.1093/bioinformatics/btw580)). `[Label-Free]` `[GUI]`
- [PMart](https://github.com/pmartR/PMart_ShinyApp) - Shiny GUI over pmartR for interactive QC, exploratory analysis, statistics, and reproducible reports on proteomics and other omics data ([paper](https://doi.org/10.1021/acs.jproteome.3c00512)). `[GUI]`
- [Eatomics](https://github.com/Millchmaedchen/Eatomics) - Shiny app for exploring MaxQuant LFQ and iBAQ tables, with experimental design, QC, differential expression, pathway analysis, and reports ([demo](https://we.analyzegenomes.com/now/eatomics/)) ([paper](https://doi.org/10.1021/acs.jproteome.0c00398)). `[Label-Free]` `[GUI]`
- [ProVision](https://github.com/JamesGallant/ProVision) - Shiny dashboard for MaxQuant LFQ and TMT downstream analysis, covering QC, differential expression, WebGestalt enrichment, and STRING networks ([demo](https://provision.shinyapps.io/provision/)) ([paper](https://doi.org/10.1093/bioinformatics/btaa620)). `[Label-Free]` `[TMT]` `[GUI]`
- [iSanXoT](https://github.com/CNIC-Proteomics/iSanXoT) - Stand-alone GUI for integrative quantitative workflows from spectrum to peptide to protein, with PTM and systems-biology analyses ([paper](https://doi.org/10.1016/j.csbj.2023.12.034)). `[GUI]`
- [ProteoSign v2](https://bioinformatics.med.uoc.gr/ProteoSign/) - Web/Docker LIMMA differential expression for MaxQuant and Proteome Discoverer tables with enrichment and publication-ready plots ([paper](https://doi.org/10.1093/nar/gkab329)). `[GUI]` 📦
- [QProMS](https://github.com/ieoresearch/QProMS) - Shiny app and R package for label-free quantitative proteomics downstream analysis from MaxQuant, FragPipe, Spectronaut, DIA-NN, and AlphaPept, with mixed missing-value imputation and exportable reports. `[Label-Free]` `[GUI]` `[API]`
- [DIAgui](https://github.com/marseille-proteomique/DIAgui) - Shiny app that filters DIA-NN report.tsv files and quantifies proteins with MaxLFQ, Top3, or iBAQ ([paper](https://doi.org/10.1093/bioadv/vbae001)). `[DIA]` `[Label-Free]` `[GUI]` `[API]`
- [SQuAPP](https://github.com/LangeLab/SQuAPP) - R Shiny app for comparing peptide, protein, and PTM quantitative data side by side, with quality checks, statistical testing, and visualization ([web app](http://squapp.langelab.org/), [paper](https://doi.org/10.1093/bioinformatics/btac628)). `[GUI]`
- [TraianProt](https://github.com/SamueldelaCamaraFuentes/TraianProt) - R package and Shiny app for analysis of wide-format proteomics tables from MaxQuant, MSFragger, DIA-NN, and Proteome Discoverer, covering filtering, differential testing, enrichment, and STRING networks. `[GUI]` `[API]`
- [ProteoArk](https://ciods.in/proteoark/) - Web/Docker platform for postprocessing MaxQuant, Proteome Discoverer, and MSFragger results (LFQ/SILAC/TMT) with DE, enrichment, and publication-ready plots ([paper](https://doi.org/10.1021/acs.jproteome.4c00556)). `[GUI]` 📦
- [Manchester Proteome Profiler (MPP)](https://mpp.sbs.manchester.ac.uk/) - Shiny platform for quantitative proteomics downstream analysis of MaxQuant, FragPipe, and Proteome Discoverer results, with dual-dataset comparison and a SAINTexpress option. `[GUI]`
- [ProteoMill](https://github.com/martinry/ProteoMill) - R Shiny app for proteomics QC, differential expression, and STRING and Reactome network enrichment ([paper](https://doi.org/10.1093/bioinformatics/btab373)). `[GUI]`
- [JUMPshiny](https://jumpshiny.genenetwork.org/) - Web platform for quantitative proteomics with experimental design, QC, batch normalization, differential expression, and enrichment ([paper](https://doi.org/10.1002/pmic.70061)). `[GUI]`
- [OncoProExp](https://oncopro.cs.ut.ee/) - Shiny platform for CPTAC cancer proteomics and phosphoproteomics: preprocessing, differential expression, survival analysis, and machine learning with SHAP ([paper](https://doi.org/10.1016/j.csbj.2025.08.038)). `[GUI]` 🎓 📦
- [POMAShiny](https://github.com/nutrimetabolomics/POMAShiny) - Shiny and Docker workflow for preprocessing, exploratory analysis, and statistics on MS metabolomics and proteomics data, built on the Bioconductor package POMA ([paper](https://doi.org/10.1371/journal.pcbi.1009148)). `[GUI]` 📦
- [MAGMa](https://github.com/shg018/MAGMa) - Web server for differential expression in proteomics aimed at subtle abundance shifts, with volcano and network plots ([preprint](https://doi.org/10.1101/2024.06.24.600424)). `[GUI]`
- [Mass Dynamics](https://www.massdynamics.com/) - Cloud workspace, with a free plan and paid tiers, for proteomics QC, differential analysis, enrichment, and collaborative sharing, with a Python client ([preprint](https://doi.org/10.1101/2022.12.12.517480)). `[GUI]` `[API]`

### Enrichment & Networks

> Tools that test enrichment and build interaction or pathway networks from proteomics results.

**Enrichment**

- [clusterProfiler](https://github.com/YuLab-SMU/clusterProfiler) - Enrichment and GSEA tool with visualization for interpreting protein and gene lists across many ontologies and species. `[API]`
- [DAVID](https://davidbioinformatics.nih.gov/) - NIH web suite for functional annotation and enrichment of gene and protein lists, with an ortholog conversion tool ([paper](https://doi.org/10.1093/nar/gkag470); [earlier paper](https://doi.org/10.1093/nar/gkac194)). `[GUI]` `[API]`
- [fgsea](https://bioconductor.org/packages/fgsea) - R/Bioconductor package for preranked gene set enrichment analysis that estimates low enrichment p-values using a multilevel Monte Carlo scheme. `[API]`
- [DOSE](https://bioconductor.org/packages/DOSE) - Bioconductor package for disease and phenotype ontology semantic similarity and enrichment, companion to clusterProfiler ([paper](https://doi.org/10.1093/bioinformatics/btu684)). `[API]`
- [simplifyEnrichment](https://bioconductor.org/packages/simplifyEnrichment/) - Bioconductor package that clusters redundant GO and enrichment terms by binary-cut similarity and compares the resulting clusterings ([paper](https://doi.org/10.1016/j.gpb.2022.04.008)). `[API]`
- [FunRich](https://www.funrich.org/) - Windows standalone enrichment analysis and protein-protein network visualization for gene and protein lists, with UniProt or custom backgrounds ([JMB](https://doi.org/10.1016/j.jmb.2020.166747); [Proteomics](https://doi.org/10.1002/pmic.201400515)). `[GUI]` 🪟
- [ProteINSIDE](https://proteinside.clermont.inrae.fr/) - Web workflow for functional annotation, putative protein secretion, and protein interaction networks from protein or gene ID lists ([paper](https://doi.org/10.1371/journal.pone.0128086)). `[GUI]`
- [TeaProt](https://github.com/ryip10903/TeaProt) - Shiny enrichment and annotation pipeline for proteomics and transcriptomics, with urPTMdb gene sets for underrepresented PTMs ([paper](https://doi.org/10.1021/acs.jproteome.2c00048)). `[GUI]`
- [Matrisome AnalyzeR](https://github.com/Matrisome/MatrisomeAnalyzeR) - Shiny app and R package to annotate and quantify extracellular-matrix (matrisome) proteins and genes in proteomic and other omics lists across multiple organisms ([paper](https://doi.org/10.1242/jcs.261255)). `[GUI]` `[API]`
- [BioTrendFinder](https://cphbat.shinyapps.io/biotrendfinder/) - Interactive web tool that ranks samples in bulk proteomics and transcriptomics data, then links the ranking to STRING networks and ontology enrichment ([preprint](https://doi.org/10.64898/2026.04.12.717932)). `[GUI]`

**Networks**

- [Cytoscape](https://cytoscape.org/) - Platform for visualizing molecular interaction networks and integrating them with expression data. `[GUI]` `[API]`
- [Cytoscape stringApp](https://apps.cytoscape.org/apps/stringapp) - Cytoscape app for STRING networks, including heterogeneous and host-parasite cross-species queries, physical and functional edges, and group-wise enrichment ([paper](https://doi.org/10.1021/acs.jproteome.2c00651)). `[GUI]`
- [Proteo3Dnet](https://bioserv.rpbs.univ-paris-diderot.fr/services/Proteo3Dnet/) - Turns mass spectrometry interactomics hit lists into explorable interaction graphs, using PDB interologs, ELM short linear motifs, and BioGRID and IntAct interactions ([NAR](https://doi.org/10.1093/nar/gkab332); [method](https://doi.org/10.1021/acs.jproteome.0c00066)). `[GUI]`
- [Proteinarium](https://proteinarium.brown.edu/) - Clusters protein-protein interaction networks from multiple samples and visualizes them in layers, to find sample subgroups with shared interactomes, with a [command-line version](https://github.com/alperuzun/Proteinarium) ([paper](https://doi.org/10.1016/j.ygeno.2020.07.028)). `[CLI]` `[GUI]`
- [Mechnetor](https://mechnetor.russelllab.org/) - Builds mechanistic protein-protein, domain, and motif networks for proteins, variants, and PTMs ([paper](https://doi.org/10.1093/nar/gkab399); [Mechismo](https://doi.org/10.1093/nar/gku1094)). `[GUI]`
- [PEPPI](https://zhanggroup.org/PEPPI/) - Consensus protein-protein interaction predictor that combines multimeric threading, sequence homology, STRING association, and machine learning, with a [standalone](https://github.com/ewbell94/PEPPI) program for proteome-scale runs ([paper](https://doi.org/10.1016/j.jmb.2022.167530)). `[CLI]` `[GUI]`

### Interaction Proteomics

> Protein-protein interactions measured by MS: scoring affinity purification (AP-MS, IP-MS) and proximity-labeling hits against contaminants, and resolving complexes from co-fractionation data.

**AP-MS scoring & contaminants**

- [SAINTexpress](https://saint-apms.sourceforge.net/) - Probabilistic confidence scoring for AP-MS bait-prey interactions from quantitative data ([SAINT](https://doi.org/10.1038/nmeth.1541); [SAINTexpress](https://doi.org/10.1016/j.jprot.2013.10.023)). `[CLI]`
- [CRAPome / RePRINT](https://reprint-apms.org/) - Contaminant repository of negative-control AP-MS data, with REPRINT scoring and network tools ([paper](https://doi.org/10.1038/nmeth.2557)). `[GUI]`
- [MiST](https://github.com/kroganlab/mist) - AP-MS bait-prey scoring from abundance, reproducibility, and specificity, run as an R pipeline ([Nature](https://doi.org/10.1038/nature10719), [protocol](https://doi.org/10.1002/0471250953.bi0819s49)). `[CLI]`
- [SFINX](https://sfinx.ugent.be/) - Straightforward Filtering Index for AP-MS and co-complex interactomics, with a web app and an R package on CRAN ([JPR](https://doi.org/10.1021/acs.jproteome.5b00666); [R package](https://doi.org/10.1093/bioinformatics/btx076)). `[GUI]` `[API]`
- [Genoppi](https://github.com/lagelab/Genoppi) - R package and Shiny app for quality control and analysis of IP-MS and other quantitative proteomics, with protein-interaction and genetic annotations ([paper](https://doi.org/10.1038/s41467-021-22648-5)). `[GUI]` `[API]`
- [WeSA](https://github.com/russelllab/wesa) - Weighted SocioAffinity scoring and ranking for bait-prey lists from affinity purification (AP-MS, IP-MS) and proximity labeling with interactive network filtering ([web](https://wesa.russelllab.org/); [paper](https://doi.org/10.1093/nar/gkae423)). `[CLI]` `[GUI]`
- [MAGPIE](https://github.com/LavalleeAdamLab/MAGPIE) - Logistic-regression confidence scoring for PPIs from human plasma IP-MS/MS using non-plasma antibody negative controls ([paper](https://doi.org/10.1021/acs.jproteome.4c00160)). `[CLI]`
- [ProHits](https://prohitsms.com/) - Open-source LIMS for interaction proteomics, covering search, SAINT scoring, and DIA-Umpire analysis ([paper](https://doi.org/10.1038/nbt1010-1015)). `[GUI]`

**Co-fractionation & complexes**

- [PCprophet](https://github.com/anfoss/PCprophet) - ML toolkit for protein-complex prediction and differential analysis from co-fractionation and SEC-SWATH-MS profiles ([paper](https://doi.org/10.1038/s41592-021-01107-5)). `[CLI]` `[GUI]`
- [ProteoAutoNet](https://github.com/guomics-lab/ProteoAutoNet) - R and Python analysis scripts, from its paper, for a co-fractionation MS (CF-MS) workflow with XGBoost co-elution PPI prediction and data augmentation ([paper](https://doi.org/10.1038/s41467-026-68686-9)). `[API]`
- [NOVA (complexome profiling)](https://sourceforge.net/projects/molbi-nova/) - Java GUI for heatmaps, clustering, and 2D plots of BN-PAGE and MS complexome profiles (not the SchweppeLab Nova) ([paper](https://doi.org/10.1093/bioinformatics/btu623)). `[GUI]`
- [ComplexBrowser](https://github.com/computproteomics/ComplexBrowser) - Shiny app that maps label-free or TMT quantification tables onto CORUM and Complex Portal complexes and scores coordinated complex fold changes; the hosted demo is offline, the app runs locally in R ([paper](https://doi.org/10.1074/mcp.TIR119.001434)). `[Label-Free]` `[TMT]` `[GUI]`
- [ProteinProjector](https://github.com/idekerlab/cellmaps_coembedding) - Cell Mapping Toolkit co-embedding that unifies AP-MS, proximity-labeling MS, SEC-MS and imaging into protein-position maps ([paper](https://doi.org/10.1093/bioadv/vbaf266)). `[CLI]`

### Sequence Annotation & Prediction

> Software that annotates or predicts protein features from sequence: domains and motifs, signal peptides, subcellular localization, isoelectric point, function, and protease cleavage sites.

- [InterProScan 6](https://github.com/ebi-pf-team/interproscan6) - Nextflow pipeline that annotates protein sequences with InterPro member-database signatures, with containerized runs and a Matches API for precomputed results. `[CLI]` `[API]` 📦
- [SignalP](https://services.healthtech.dtu.dk/services/SignalP-6.0/) - Predicts signal peptides and their cleavage sites across bacteria, archaea, and eukaryotes with a protein language model ([paper](https://doi.org/10.1038/s41587-021-01156-3); [earlier paper](https://doi.org/10.1038/s41587-019-0036-z)). `[CLI]` `[GUI]` 🎓
- [PSORTb](https://www.psort.org/psortb/) - Predicts subcellular localization of prokaryotic proteins, with a web server, a standalone program, and a Docker image; companion [PSORTdb](https://db.psort.org/) holds precomputed localizations ([paper](https://doi.org/10.1093/bioinformatics/btq249)). `[CLI]` `[GUI]` 📦
- [IPC 2.0](https://ipc2.mimuw.edu.pl/) - Predicts isoelectric points and pKa values of proteins and peptides with a deep-learning and support vector regression model ([paper](https://doi.org/10.1093/nar/gkab295)). `[CLI]` `[GUI]`
- [INGA](https://inga.bio.unipd.it/) - Predicts Gene Ontology functions for proteins from homology, domain architecture, and protein interaction networks ([paper](https://doi.org/10.1093/nar/gkz375)). `[API]`
- [SLiMSuite](https://github.com/slimsuite/SLiMSuite) - Open-source toolkit for discovering and analyzing short linear motifs in protein sequences, including SLiMFinder ([method](https://doi.org/10.1371/journal.pone.0000967); [server](https://doi.org/10.1093/nar/gkq440)). `[CLI]`
- [StructureMapper](https://github.com/nurmians/StructureMapper) - Maps sequence features such as PTMs and cleavage sites onto homologous PDB structures, with accessible surface area, DSSP, and interface annotations ([paper](https://doi.org/10.1093/bioinformatics/bty086)). `[CLI]`
- [ProsperousPlus](http://prosperousplus.unimelb-biotools.cloud.edu.au/) - Platform for training and deploying protease-specific substrate cleavage predictors ([paper](https://doi.org/10.1093/bib/bbad372); [iProt-Sub](https://doi.org/10.1093/bib/bby028)). `[CLI]` `[GUI]`

### Visualization

> Viewing spectra and chromatograms, mapping peptides and modifications onto sequences and structures, exploring results, and sharing them.

**Spectra & chromatograms**

- [PDV](https://github.com/wenbostar/PDV) - Graphical viewer for proteomics data, including spectra and identification results, with a command-line batch mode for TIC figures. `[CLI]` `[GUI]`
- [spectrum_utils](https://github.com/bittremieuxlab/spectrum_utils) - Python package for MS/MS spectrum processing, ProForma annotation, USI loading, and publication-quality and interactive plotting ([paper](https://doi.org/10.1021/acs.jproteome.2c00632)). `[API]`
- [IPSA (Interactive Peptide Spectral Annotator)](https://github.com/coongroup/IPSA) - Web/Docker annotator for interactive, SVG-exportable peptide MS/MS figures and fragment-ion stats ([hosted](http://www.interactivepeptidespectralannotator.com/); [paper](https://doi.org/10.1074/mcp.tir118.001209)). `[GUI]` 📦
- [Annotator](https://github.com/snijderlab/annotator) - Interactive desktop spectrum annotator for complex ProForma peptidoforms spanning bottom-up, middle-down, top-down, cross-linking, and glycopeptides ([paper](https://doi.org/10.1021/acs.analchem.5c02832)). `[GUI]`
- [Quetzal](https://proteomecentral.proteomexchange.org/quetzal/) - Web/API peptide fragment-ion annotator using the PSI mzPAF standard, with publication-quality figures ([paper](https://doi.org/10.1021/acs.jproteome.5c00092)). `[GUI]` `[API]`
- [MassSpectrum Analyzer](https://github.com/Kristian-Karlic/MassSpectrum-Analyzer) - Interactive desktop tool for custom fragment annotation and modification-focused rescoring of PSMs from MSFragger, MaxQuant, MetaMorpheus, and related engines ([preprint](https://doi.org/10.64898/2026.06.22.733873)). `[GUI]` 🧪
- [MS_Piano](https://chemdata.nist.gov/dokuwiki/doku.php?id=peptidew:ms_piano) - NIST tool that annotates CID and ETD peaks of peptides and N- and O-glycopeptides with product ions and spectral-quality scores; includes convert2msp for MSFragger and pGlyco results ([paper](https://doi.org/10.1021/acs.jproteome.1c00324)). `[CLI]` 🪟
- [mms2plot](https://github.com/lileir/mms2plot) - R package for batch mirror and aligned MS/MS plots comparing modified and unmodified peptide PSMs, with PDF vector output for PTM validation ([paper](https://doi.org/10.1002/pmic.202000061)). `[API]`
- [pyOpenMS-viz](https://github.com/OpenMS/pyopenms_viz) - Pandas DataFrame plotting API for MS spectra, chromatograms, mobilograms, and peak maps with matplotlib/bokeh/plotly backends ([paper](https://doi.org/10.1021/acs.jproteome.4c00873)). `[API]`
- [BatMass](https://batmass.org/) - Java/NetBeans LC-MS map and spectrum viewer for mzML and mzXML files, with linked 2D map and spectrum views ([paper](https://doi.org/10.1021/acs.jproteome.6b00021); [GitHub](https://github.com/chhh/batmass)). `[GUI]`
- [MsXpertSuite](http://www.msxpertsuite.org/) - Free suite for MS data visualization/mining (**mineXpert2**, Debian bullseye) and polymer chemistry modelling (**massXpert2**); mzML/mzXML/MGF and native Bruker timsTOF ([MineXpert](https://doi.org/10.1021/acs.jproteome.9b00099), [MineXpert2](https://doi.org/10.1021/jasms.0c00402)). `[GUI]`
- [MassDash](https://github.com/Roestlab/massdash) - Web and Python dashboard for interactive DIA chromatogram and ion-mobility visualization ([paper](https://doi.org/10.1021/acs.jproteome.4c00026)). `[DIA]` `[CLI]` `[GUI]` `[API]` 📦
- [DrawAlignR](https://github.com/Roestlab/DrawAlignR) - R package and Shiny viewer for aligned MS2 chromatograms from OpenMS, OpenSWATH, and PyProphet workflows ([paper](https://doi.org/10.1002/pmic.201900353)). `[DIA]` `[GUI]` `[API]`
- [GNPS Dashboard](https://dashboard.gnps2.org/) - Browser LC/GC-MS viewer for public MassIVE, PRIDE, and MetaboLights files and for private files, with shareable links for public views ([GitHub](https://github.com/Wang-Bioinformatics-Lab/GNPS_LCMSDashboard)) ([paper](https://doi.org/10.1038/s41592-021-01339-5)). `[GUI]`
- [MALDIquant](https://strimmerlab.github.io/software/maldiquant/) - R/CRAN pipeline for MALDI-TOF and other mass spectrometry data: baseline correction, peak detection and alignment, and quantification ([paper](https://doi.org/10.1093/bioinformatics/bts447)). `[API]`
- [Mass-Up](https://www.sing-group.org/mass-up/) - MALDI-TOF preprocessing and machine-learning tool (biomarker discovery, PCA, clustering/biclustering, classification) ([paper](https://doi.org/10.1186/s12859-015-0752-4)). `[GUI]`

**Sequence, structure & PTM mapping**

- [PepMapViz](https://github.com/Genentech/PepMapViz) - R/Shiny toolkit for mapping MS peptides onto protein sequences with domains, mutations, and PTM highlights across conditions ([paper](https://doi.org/10.1093/bioinformatics/btaf404)). `[GUI]` `[API]`
- [PrIntMap-R](https://github.com/Champion-Lab/PrIntMap-R) - Shiny app for intensity-aware intraprotein peptide coverage maps from bottom-up searches, with PTM annotation and sample comparisons ([paper](https://doi.org/10.1021/acs.jproteome.2c00606); [online](https://championlab.shinyapps.io/printmap-r/)). `[GUI]`
- [SCV (Sequence Coverage Visualizer)](https://github.com/Gaolaboratory/SCV) - Maps MS peptide/PTM coverage onto AlphaFold or custom PDB 3D structures from the command line or a local Python version; the hosted web app is offline ([paper](https://doi.org/10.1021/acs.jproteome.2c00358)). `[CLI]`
- [Protter](https://protter.ethz.ch/) - Web tool for interactive transmembrane topology illustrations that overlay UniProt features, PeptideAtlas evidence, and experimental peptides ([paper](https://doi.org/10.1093/bioinformatics/btt607)). `[GUI]`
- [ProtVista](https://github.com/ebi-webcomponents/protvista) - Nightingale-based web-component feature viewer for UniProt sequence annotations, variants, and structure ([ProtVista](https://doi.org/10.1093/bioinformatics/btx120), [Nightingale](https://doi.org/10.1093/bioadv/vbad064)). `[GUI]` `[API]`
- [PTMVision](https://github.com/Integrative-Transcriptomics/PTMVision) - Interactive web app for exploring MS-derived PTM landscapes (MaxQuant, MSFragger, Spectronaut, Sage, ionbot, mzIdentML/CSV) with sequence and 3D/contact-map views; the hosted server is offline, the Docker image runs it locally ([paper](https://doi.org/10.1021/acs.jproteome.4c00679)). `[GUI]` 📦
- [CURTAIN-PTM](https://curtainptm.proteo.info/) - CURTAIN companion for PTM-centric MS datasets, with phospho and ubiquitylation site views, Kinase Library upstream predictions, and shareable analysis sessions ([paper](https://doi.org/10.1073/pnas.2312676121)). `[GUI]`
- [PTMOverlay](https://github.com/evergreen700/PTMOverlay) - Snakemake pipeline that overlays pepXML PTM sites onto KEGG/MUSCLE multi-species protein alignments to visualize evolutionary conservation ([preprint](https://doi.org/10.64898/2026.02.03.703592)). `[CLI]` 🧪
- [iceLogo](https://iomics.ugent.be/icelogoserver/) - CompOmics web and SOAP tool for probability-based consensus sequence logos of peptides against proteome- or protocol-aware backgrounds ([Nat Methods](https://doi.org/10.1038/nmeth1109-786); [NAR server](https://doi.org/10.1093/nar/gkv385)). `[GUI]` `[API]`
- [dagLogo](https://bioconductor.org/packages/dagLogo/) - Bioconductor package for group-level significance of amino-acid residues in aligned or unaligned subsequences, shown as sequence logos ([paper](https://doi.org/10.1371/journal.pone.0242030)). `[API]`
- [UniprotR](https://cran.r-project.org/package=UniprotR) - R package to retrieve UniProtKB annotations for accession lists and plot GO, physicochemical, chromosomal, and network summaries for proteomics results. `[API]`

**Results exploration & plots**

- [CURTAIN](https://curtain.proteo.info/) - Browser tool for interactive exploration and shareable weblink sessions of MS proteomics volcano/protein data (AlphaFold, interactors, disease links) ([paper](https://doi.org/10.1073/pnas.2312676121)). `[GUI]`
- [ProteoPlotter](https://github.com/JGM-Lab-UoG/ProteoPlotter) - Executable R/Shiny companion to Perseus for volcano, PCA, Venn/UpSet, dynamic-range, and 1D-annotation heatmap figures ([paper](https://doi.org/10.1021/acs.jproteome.4c00963)). `[GUI]` 🪟
- [Instant Clue](https://github.com/hnolCol/instantclue) - PyQt desktop suite for interactive omics visualization and statistics (clustering, enrichment, multi-block integration), with a proteomics toolkit for 1D enrichment and FASTA and PTM helpers ([paper](https://doi.org/10.1038/s41598-018-31154-6)). `[GUI]` 🪟 🍎
- [VolcaNoseR](https://huygens.science.uva.nl/VolcaNoseR/) - Shiny web app for creating, labeling, exploring, and sharing interactive volcano plots from genome/proteome screens ([GitHub](https://github.com/JoachimGoedhart/VolcaNoseR); [paper](https://doi.org/10.1038/s41598-020-76603-3)). `[GUI]`
- [OmicsVolcano](https://github.com/IrinaVKuznetsova/OmicsVolcano) - R/Shiny interactive volcano explorer for omics tables, with optional mitochondrial-process overlays ([paper](https://doi.org/10.1016/j.xpro.2020.100279)). `[GUI]`
- [ExpressVis](https://omicsmining.ncpsb.org.cn/ExpressVis) - Interactive expression explorer for microarray, RNA-seq, and mass spectrometry data ([NAR](https://doi.org/10.1093/nar/gkac399); [PPIExp](https://doi.org/10.1021/acs.jproteome.8b00713)). `[GUI]`
- [piNET](https://pinet-server.org/) - Web platform for downstream analysis and visualization of proteomics data ([paper](https://doi.org/10.1093/nar/gkaa436)). `[GUI]`
- [ComplexHeatmap](https://github.com/jokergoo/ComplexHeatmap) - R/Bioconductor package for generating annotated heatmaps, applied to proteomics expression matrices. `[API]`
- [Heatmapper2](https://heatmapper2.ca/) - Web heatmap suite with expression, pairwise-distance, and mzML spectral heatmap and 3D contour views ([paper](https://doi.org/10.1093/nar/gkaf385)). `[GUI]`
- [MS-Helios](https://sourceforge.net/projects/ms-helios/) - Circos wrapper that builds circular proteome and multi-omic maps without hand-written Circos configurations ([paper](https://doi.org/10.1186/s12859-018-2564-9)). `[CLI]`
- [PathVisio](https://pathvisio.org/) - Open-source Java editor for drawing and analyzing biological pathways in the GPML format used by WikiPathways ([paper](https://doi.org/10.1371/journal.pcbi.1004085)). `[GUI]`

**Result sharing & integration**

- [Limelight](https://limelight-ms.org/) - Web platform for sharing and visualizing full-stack DDA proteomics results (PSMs through proteins/modifications) across search pipelines ([paper](https://doi.org/10.1021/acs.jproteome.4c00968)). `[DDA]` `[GUI]`
- [PINT (Proteomics INTegrator)](https://github.com/proteomicsyates/PINT) - Self-hostable web repository to store, query, and visualize lab proteomics results with UniProt annotations ([paper](https://doi.org/10.1021/acs.jproteome.8b00711)). `[GUI]`
- [PACOM](https://github.com/smdb21/PACOM) - Java desktop tool to import, integrate, and compare multiple proteomics identification datasets ([paper](https://doi.org/10.1021/acs.jproteome.7b00858)). `[GUI]`
- [vMS-Share](https://vmsshare.nist.gov/) - NIST web repository for interactive chromatogram/spectrum visualization and mining of shared proteomics (and other MS) experiments ([paper](https://www.nist.gov/publications/visual-mass-spec-share-vms-share-new-public-web-based-mass-spectrometry-visualization)). `[GUI]`

### Quality Control

> Quality control from the instrument to the results: LC-MS performance, sample contamination, spectrum quality, and checks on search and quantification output.

**Instrument & LC performance**

- [RawTools](https://github.com/kevinkovalchik/RawTools) - Parses, quantifies and runs QC on Thermo Orbitrap .raw files from DDA runs, with the RawToolsViz app for local plots ([paper](https://doi.org/10.1021/acs.jproteome.8b00721)). `[DDA]` `[CLI]` `[GUI]`
- [rawDiag](https://github.com/fgcz/rawDiag) - R package that makes diagnostic plots from raw files to support LC-MS method optimization. `[API]`
- [rawrr](https://bioconductor.org/packages/rawrr) - R package that reads Thermo raw files directly through Thermo's RawFileReader. `[API]`
- [PeakQC](https://github.com/pnnl/IonToolPack) - Automated QC of raw MS runs with PCA on MS1 data and outlier detection; ships in IonToolPack ([paper](https://doi.org/10.1021/jasms.4c00146)). `[GUI]` 🪟
- [QC-ART](https://github.com/stanfill/QC-ART) - R package for dynamic, unsupervised real-time QC scoring of MS runs ([paper](https://doi.org/10.1074/mcp.RA118.000648)). `[API]`
- [QCloud2](https://qcloud2.crg.eu/) - CRG cloud and local system for longitudinal proteomics lab instrument QC with automated pipelines ([demo](https://demo.qcloud2.crg.eu/), [pipeline](https://github.com/proteomicsunitcrg/qcloud2-pipeline), [paper](https://doi.org/10.1021/acs.jproteome.0c00853)). `[GUI]` `[API]`
- [QCMAP](https://github.com/taiyunkim/QCMAP) - Tracks LC-MS instrument performance across instruments from MaxQuant summary metrics, as a Shiny app run from its repository ([paper](https://doi.org/10.1002/pmic.201900068)). `[GUI]`
- [SProCoP](https://skyline.ms/home/software/Skyline/tools/skyts-details.view?name=SProCoP) - Skyline external tool that applies statistical process control (control charts, Pareto) to intensity, mass accuracy, retention time, and peak asymmetry ([paper](https://doi.org/10.1007/s13361-013-0824-5)). `[GUI]`
- [MSstatsQC](https://bioconductor.org/packages/MSstatsQC/) - R package for longitudinal system-suitability and QC monitoring. `[API]`
- [MsQuality](https://bioconductor.org/packages/MsQuality/) - Bioconductor package that computes HUPO-PSI mzQC quality metrics per sample from Spectra, MsExperiment and Chromatograms objects ([paper](https://doi.org/10.1093/bioinformatics/btad618)). `[API]`
- [Rapid QC-MS](https://github.com/czbiohub-sf/Rapid-QC-MS) - Interactive dashboard for real-time LC-MS/MS acquisition QC (internal-standard RT/m/z/intensity, Slack/email alerts, Google Drive sync) via mzML ([paper](https://doi.org/10.1021/acs.analchem.4c00786)). `[GUI]` 🪟
- [iDIA-QC](https://github.com/guomics-lab/iDIA-QC) - GUI for AI quality control of DIA raw files (Orbitrap, TripleTOF, timsTOF) using msConvert/DIA-NN metrics ([paper](https://doi.org/10.1038/s41467-024-54871-1)). `[DIA]` `[GUI]`

**Sample contamination**

- [HowDirty](https://github.com/DavidGZ1/HowDirty) - R package that turns Skyline MS1 contaminant features into HTML reports of PEG, detergent and other LC-MS sample contaminants ([paper](https://doi.org/10.1002/pmic.202300134)). `[CLI]` `[GUI]` `[API]`
- [CAT-APP](https://www.bloodecosystem.com/tools/CAT-APP/) - Web platform that detects and corrects erythrocyte/platelet/coagulation contamination in plasma proteomics matrices ([preprint](https://doi.org/10.1101/2025.07.08.663798)). `[GUI]`

**Spectrum quality & preprocessing**

- [SpecQuality](https://github.com/alkayadav10/SpecQuality) - MS/MS spectral quality scores (SQS) from ten features via geometric mean or XGBoost for pre-search triage and post-search PSM validation ([paper](https://doi.org/10.1021/jasms.5c00168)). `[CLI]`
- [SPEQ](https://github.com/sor8sh/SPEQ) - Deep neural-network classifier of high- vs low-quality peptide MS/MS spectra (MGF) ([paper](https://doi.org/10.1093/bioinformatics/btab874)). `[CLI]`
- [pClean](https://github.com/AimeeD90/pClean_release) - R package that preprocesses high-resolution MS/MS spectra before database search: it removes label-associated ions, reduces isotopes, deconvolutes charge and clears uninformative peaks ([paper](https://doi.org/10.1021/acs.jproteome.9b00141)). `[API]`
- [MS2-Deisotoper](https://github.com/aidantay/MS2-Deisotoper) - Java pre-search tool that finds monoisotopic peaks and removes isotopes from centroided fragment spectra ([paper](https://doi.org/10.1002/pmic.201800444)). `[CLI]` `[GUI]`
- [SpectiCal](https://github.com/PlantProteomes/SpectiCal) - Pre-search MS2 m/z calibration of mzML data from known low-mass ions, with common-peak reports and calibrated output files ([paper](https://doi.org/10.1021/acs.jproteome.3c00882)). `[CLI]`
- [compareMS2](https://github.com/524D/compareMS2) - Computes global similarity and distance between MS/MS datasets in MGF format for QC, phylogenetics and species authentication ([paper](https://doi.org/10.1021/acs.jproteome.2c00457)). `[CLI]` `[GUI]`

**Search & quantification results**

- [PTXQC](https://github.com/cbielow/PTXQC) - R package that generates HTML and PDF QC reports from MaxQuant txt or mzTab files ([paper](https://doi.org/10.1021/acs.jproteome.5b00780)). `[API]`
- [DO-MS](https://do-ms.slavovlab.net/) - Interactive app for data-driven LC-MS/MS method optimization and QC of MaxQuant DDA and DIA-NN DIA results ([paper](https://doi.org/10.1021/acs.jproteome.3c00177)). `[DDA]` `[DIA]` `[GUI]`
- [pmultiqc](https://pmultiqc.quantms.org/) - MultiQC plugin for metadata-oriented proteomics QC reports (quantms, MaxQuant, DIA-NN, FragPipe, mzIdentML, ProteoBench) with SDRF sample grouping ([paper](https://doi.org/10.1016/j.mcpro.2026.101530)). `[CLI]`
- [QC-espresso](https://github.com/lanfredig/QC-espresso_DIA) - Quality-control reports for DIA-NN results, read from report.parquet and the FASTA, covering contaminants, LC performance and quantification ([preprint](https://doi.org/10.64898/2026.10.29.762921)). `[DIA]` `[GUI]` 🧪
- [proteoQC](https://github.com/wenbostar/proteoQC) - R package that writes HTML quality reports for MS/MS search results. `[API]`
- [LAMPrEY](https://github.com/LewisResearchGroup/LAMPrEY) - Docker-based QC pipeline server for large-cohort quantitative proteomics that automates MaxQuant and RawTools processing with a web dashboard and API ([paper](https://doi.org/10.1021/acs.analchem.6c02944)). `[TMT]` `[GUI]` `[API]` 📦
- [ProteoGyver](https://github.com/varjolab/Proteogyver) - Docker web app for QC and preliminary differential and SAINT interactome analysis of MS proteomics data ([paper](https://doi.org/10.1093/bioinformatics/btag050)). `[GUI]` 📦
- [diagFDR](https://cran.r-project.org/package=diagFDR) - R package for target-decoy FDR diagnostics of decoy ratio, calibration and stability across MaxQuant, DIA-NN and mzIdentML outputs ([preprint](https://doi.org/10.64898/2026.04.16.718468)). `[API]`
- [TargetDecoy](https://bioconductor.org/packages/TargetDecoy) - Bioconductor package with diagnostic plots that check the target-decoy method on PSM score distributions ([paper](https://doi.org/10.1021/acs.jproteome.2c00423)). `[API]`

### Pipelines & Frameworks

> Frameworks and suites for building or running analyses, and the libraries they build on. Workflow-managed pipelines are under [Cloud & HPC](#cloud--hpc).

**Frameworks & suites**

- [FragPipe](https://fragpipe.nesvilab.org/) - See [Discovery Proteomics](#discovery-proteomics).
- [OpenMS](https://www.openms.de/) - Open-source C++ and Python framework with composable tools for building MS data workflows. `[CLI]` `[GUI]` `[API]`
- [Trans-Proteomic Pipeline (TPP)](https://tppms.systemsbiology.net/) - Open-source suite for identification, validation, quantification, and visualization ([paper](https://doi.org/10.1021/acs.jproteome.2c00624)). `[CLI]` `[GUI]`
- [MetaMorpheus](https://github.com/smith-chem-wisc/MetaMorpheus) - Search and analysis platform with PTM discovery (G-PTM-D), m/z calibration and label-free quantification. `[DDA]` `[Label-Free]` `[CLI]` `[GUI]`
- [Philosopher](https://philosopher.nesvilab.org/) - Command-line toolkit for proteomics validation, protein inference, FDR filtering and quantification, wrapping PeptideProphet and ProteinProphet ([paper](https://doi.org/10.1038/s41592-020-0912-y)). `[CLI]`
- [Proline](https://www.profiproteomics.fr/proline/) - Open-source suite for validating peptide identifications and quantifying label-free and isobaric-labelled data, with PTM site analysis ([paper](https://doi.org/10.1093/bioinformatics/btaa118)). `[Label-Free]` `[TMT]` `[GUI]`
- [PIQMIe](https://github.com/arnikz/PIQMIe) - Self-hostable post-processor for MaxQuant and Andromeda results that links identifications and quantities to UniProt in SQLite ([paper](https://doi.org/10.1093/nar/gku478)). `[GUI]` `[API]` 📦
- [PIA](https://github.com/medbioinf/pia) - Protein inference from one or several search engine results, run from the command line, Docker or Bioconda ([2015](https://doi.org/10.1021/acs.jproteome.5b00121); [2018](https://doi.org/10.1021/acs.jproteome.8b00723)). `[CLI]` 📦
- [Ursgal](https://github.com/ursgal/ursgal) - Python module providing a unified interface to run, combine, and post-process results from multiple bottom-up search engines. `[CLI]` `[API]`
- [ProteomIQon](https://csbiology.github.io/ProteomIQon/) - Command-line tools for building MS proteomics pipelines, from mzML conversion to protein inference and quantification ([Zenodo](https://doi.org/10.5281/zenodo.6335068)). `[CLI]`
- [MS-PyCloud](https://github.com/huizhanglab-jhu/ms-pycloud) - Desktop GUI pipeline for proteomic and glycoproteomic LC-MS/MS: search, PSM-level FDR, protein inference, and glycopeptide and phosphosite quantification, with AWS support ([paper](https://doi.org/10.1021/acs.analchem.3c01497)). `[GUI]`

**Libraries & data structures**

- [pyteomics](https://github.com/levitsky/pyteomics) - Python library for proteomics data formats and peptide calculations such as mass, isotope pattern, charge and retention time ([paper](https://doi.org/10.1007/s13361-012-0516-6), [update](https://doi.org/10.1021/acs.jproteome.8b00717)). `[API]`
- [mzcore (rustyms)](https://github.com/rusteomics/mzcore) - Rust (and Python) libraries for ProForma peptidoforms, theoretical fragmentation, and spectrum matching across complex PTM/XL/glyco cases ([paper](https://doi.org/10.1021/acs.analchem.5c02832)). `[API]`
- [MzJava](https://mzjava.expasy.org/) - Java API for MS spectra and peptide and glycan molecules, with fragmentation, spectrum clustering and consensus, and scoring and alignment ([paper](https://doi.org/10.1016/j.jprot.2015.06.013)). `[API]`
- [Nova](https://github.com/SchweppeLab/Nova) - C# library for reading, writing and managing MS spectra and data for real-time applications ([paper](https://doi.org/10.1021/jasms.5c00141)). `[API]`
- [MSnbase](https://bioconductor.org/packages/MSnbase) - R/Bioconductor infrastructure that takes MS data from raw files to quantitative results ([paper](https://doi.org/10.1093/bioinformatics/btr645), [update](https://doi.org/10.1021/acs.jproteome.0c00313), [iPQF](https://doi.org/10.1093/bioinformatics/btv675)). `[API]`
- [QFeatures](https://bioconductor.org/packages/QFeatures) - R/Bioconductor infrastructure for managing quantitative features across PSM, peptide, and protein levels; the data backbone the scp package builds on. `[API]`
- [PSMatch](https://bioconductor.org/packages/PSMatch) - R/Bioconductor package to load and filter PSMs, model peptide-protein adjacency/shared peptides, and annotate MS2 fragment ions ([preprint](https://doi.org/10.31219/osf.io/62v9p_v2)). `[API]`
- [R for Mass Spectrometry](https://www.rformassspectrometry.org/) - Coordinated R/Bioconductor packages for interoperable MS proteomics and metabolomics analysis. `[API]`
- [ProteoPy](https://github.com/UKHD-NP/proteopy) - AnnData-based Python framework for peptide- and protein-level quantitative proteomics (import, QC, differential testing, COPF proteoform grouping) with scanpy/muon compatibility ([preprint](https://doi.org/10.64898/2026.03.31.715273)). `[API]`
- [alphapepttools](https://github.com/MannLabs/alphapepttools) - Search- and quantification-engine-agnostic downstream proteomics toolkit that loads results via AlphaBase into AnnData for Scverse/scanpy workflows (optional AlphaQuant differential expression). `[API]`

### Cloud & HPC

> Workflow-managed pipelines (Nextflow, Snakemake, WDL, Galaxy) that run whole analyses on clusters and in the cloud.

- [nf-core/quantms](https://github.com/bigbio/quantms) - Nextflow pipeline for DDA label-free and TMT/iTRAQ quantification, with DIA analysis in quantmsdiann ([paper](https://doi.org/10.1038/s41592-024-02343-1)). `[DDA]` `[Label-Free]` `[TMT]` `[CLI]` 📦
- [quantmsdiann](https://github.com/bigbio/quantmsdiann) - Nextflow pipeline that runs DIA-NN from SDRF metadata through library prediction, search and quantification, with containers for HPC and cloud. `[DDA]` `[DIA]` `[Label-Free]` `[CLI]` 🎓 📦
- [Frag'n'Flow](https://github.com/ronalabrcns/FragNFlow) - Nextflow pipeline around FragPipe for large-scale quantitative proteomics on HPC, cloud and cluster systems ([paper](https://doi.org/10.1186/s12859-025-06305-y)). `[DDA]` `[DIA]` `[Label-Free]` `[TMT]` `[CLI]` 🎓 📦
- [WOMBAT-P](https://github.com/wombat-p/WOMBAT-Pipelines) - Nextflow platform that runs and benchmarks four label-free workflows from SDRF-Proteomics inputs ([paper](https://doi.org/10.1021/acs.jproteome.3c00636)). `[Label-Free]` `[CLI]` 📦
- [MoTrPAC proteomics pipeline](https://github.com/MoTrPAC/motrpac-proteomics-pipeline) - WDL pipeline run with Cromwell and caper on Google Cloud for MS-GF+ with MASIC and PlexedPiper, and for MaxQuant analyses ([Zenodo](https://doi.org/10.5281/zenodo.13235298)). `[Label-Free]` `[TMT]` `[CLI]` 📦
- [PANOPLY](https://github.com/broadinstitute/PANOPLY) - Proteogenomic analysis on the Terra cloud platform for CPTAC data: association, NMF clustering, CNA-protein correlation, GSEA and ssGSEA ([paper](https://doi.org/10.1038/s41592-021-01176-6)). `[GUI]`
- [CloudProteoAnalyzer](https://github.com/Biocomputing-Research-Group/CloudProteoAnalyzer) - Web interface for proteomics identification and quantification on HPC clusters, running Sipros Ensemble and ProRata with Slurm ([paper](https://doi.org/10.1093/bioadv/vbae024)). `[GUI]`
- [snakemake-ms-proteomics](https://github.com/MPUSP/snakemake-ms-proteomics) - Snakemake workflow for label-free DDA and DIA analysis built on FragPipe and MSstats, with automated QC reports. `[DDA]` `[DIA]` `[Label-Free]` `[CLI]` 🎓
- [ddamsproteomics](https://github.com/lehtiolab/ddamsproteomics) - Nextflow pipeline for DDA proteomics: MSGF+ search, Percolator scoring, OpenMS and Dinosaur quantification, and Msstitch peptide and protein tables. `[DDA]` `[CLI]`
- [ProtPipe](https://github.com/NIH-CARD/ProtPipe) - Singularity pipeline, run from the command line or SLURM, for DIA-NN, Spectronaut and FragPipe output: QC, differential abundance, enrichment, AP-MS and immunopeptidomics ([paper](https://doi.org/10.1093/gpbjnl/qzae083)). `[CLI]` 📦
- [Galaxy Proteomics (usegalaxy.eu)](https://proteomics.usegalaxy.eu/) - Dedicated European Galaxy server for MS proteomics tools and workflows. `[GUI]`
- [Sage](https://github.com/lazear/sage) - See [Identification](#identification).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## AI & Machine Learning in Proteomics

_Last Verified: Q4 2026_

> Machine learning and deep learning applied to proteomics: predicting spectra, retention time and detectability, rescoring, de novo sequencing, spectrum embeddings, and sample classification. Entries require a working repository with documentation.

**Spectrum, retention-time & mobility prediction**

- [Prosit](https://www.proteomicsdb.org/prosit/) - Deep learning models for fragment intensity and retention time prediction, used for spectral libraries and rescoring (browser web UI; programmatic access via [Koina](#prediction-services--structure-models)). `[GUI]`
- [MS2PIP](https://github.com/compomics/ms2pip) - Machine-learning predictor of peptide fragmentation spectra for spectral libraries and rescoring. `[CLI]` `[API]`
- [DeepLC](https://github.com/compomics/DeepLC) - Retention time prediction for peptides, including modified peptides not seen during training. `[CLI]` `[GUI]` `[API]`
- [Altimeter](https://github.com/GoldfarbLab/Altimeter) - Predicts NCE-dependent fragment intensities via cubic B-splines, with isolation-window-aware isotopes; hosted on Koina ([preprint](https://doi.org/10.64898/2026.02.16.706201)). `[API]` 🧪
- [CoSpred](https://github.com/pfizer-opensource/CoSpred) - End-to-end workflow to train and run full MS/MS (or classical b/y) spectrum predictors from raw data using Transformer or BiGRU models ([paper](https://doi.org/10.1002/pmic.70004)). `[CLI]`
- [pDeepXL](https://github.com/pFindStudio/pDeepXL) - Deep learning MS/MS spectrum predictor for cleavable and non-cleavable cross-linked peptide pairs, trained by transfer learning ([paper](https://doi.org/10.1021/acs.jproteome.0c01004)). `[CLI]` `[API]`
- [Ionmob](https://github.com/theGreatHerrLebert/ionmob) - Python framework for peptide collisional cross-section (CCS) prediction from timsTOF data, with pretrained models ([paper](https://doi.org/10.1093/bioinformatics/btad486)). `[API]`

**Detectability prediction**

- [Pfly](https://github.com/wilhelm-lab/dlomix) - Deep learning peptide detectability (flyer/non-flyer) predictor shipped in the DLOmix framework, fine-tunable per experiment ([paper](https://doi.org/10.1021/acs.jproteome.4c00973)). `[API]`
- [PepFormer](https://github.com/WLYLab/PepFormer) - Transformer/GRU Siamese network for sequence-only peptide detectability prediction with contrastive learning ([paper](https://doi.org/10.1021/acs.analchem.1c00354)). `[CLI]`
- [DeepMSPeptide](https://github.com/vsegurar/DeepMSPeptide) - Deep learning proteotypic-peptide detectability predictor that uses only the peptide sequence ([paper](https://doi.org/10.1093/bioinformatics/btz708)). `[CLI]`
- [DeepPD](https://github.com/leonern/DeepPD) - Peptide detectability predictor combining ESM-2 embeddings with an information-bottleneck multi-feature model ([paper](https://doi.org/10.1007/s12539-024-00665-4)). `[CLI]`

**Rescoring**

- [MS2Rescore](https://github.com/compomics/ms2rescore) - Modular PSM rescoring platform that adds predicted spectral and related features; its TIMS²Rescore mode uses IM2Deep for DDA-PASEF data from timsTOF ([paper](https://doi.org/10.1021/acs.jproteome.3c00785), [TIMS²Rescore](https://doi.org/10.1021/acs.jproteome.4c00609)). `[CLI]` `[GUI]` `[API]`
- [MSBooster](https://github.com/Nesvilab/MSBooster) - Adds deep-learning-predicted features (spectra, retention time) to rescore peptide identifications. `[CLI]`
- [Oktoberfest](https://github.com/wilhelm-lab/oktoberfest) - Pipeline for collision energy calibration, PSM rescoring, and spectral library generation with Prosit models served through Koina ([paper](https://doi.org/10.1002/pmic.202300112)). `[CLI]`

**De novo sequencing**

- [Casanovo](https://github.com/Noble-Lab/casanovo) - Transformer de novo peptide sequencer, with database-search scoring, for MS/MS spectra ([paper](https://doi.org/10.1038/s41467-024-49731-x)). `[CLI]`
- [InstaNovo](https://github.com/instadeepai/InstaNovo) - De novo peptide sequencing combining a transformer model (InstaNovo) with a diffusion model (InstaNovo+) that refines predicted sequences by iterative decoding ([paper](https://doi.org/10.1038/s42256-025-01019-5)). `[CLI]` 🎓
- [Modanovo](https://github.com/gagneurlab/Modanovo) - PTM-aware de novo sequencer built on Casanovo, trained on in vivo and synthetic modified spectra (MULTI-PTM / PROSPECT-PTM) ([paper](https://doi.org/10.1016/j.mcpro.2025.101501)). `[CLI]`
- [DiNovo](https://github.com/YanFuGroup/DiNovo) - Mirror-protease de novo sequencing with MirrorFinder pairing, MirrorNovo (GPU deep learning), and pNovoM2 (CPU) ([paper](https://doi.org/10.1038/s41467-026-70224-6)). `[CLI]` `[GUI]` 🪟
- [Transformer-DIA](https://github.com/Biocomputing-Research-Group/Transformer-DIA) - Transformer de novo peptide sequencer for multiplexed DIA MS/MS spectra, formerly named Casanovo-DIA ([paper](https://doi.org/10.1109/bibe60311.2023.00013)). `[DIA]` `[CLI]`
- [NovoRank](https://github.com/HanyangBISLab/NovoRank) - Re-ranks de novo peptide candidates from Casanovo, PEAKS, and pNovo3 with spectral clustering and a deep-learning model to improve PSM precision and recall ([paper](https://doi.org/10.1021/acs.jproteome.4c00300)). `[CLI]` 🎓
- [DeNovoGUI](https://compomics.github.io/projects/denovogui) - See [Discovery Proteomics](#discovery-proteomics).
- [Novor (novor.cloud)](https://novor.cloud/) - See [Discovery Proteomics](#discovery-proteomics).
- [Awesome De Novo Peptide Sequencing](https://jeroen.vangoey.be/awesome_de_novo_peptide_sequencing/) - See [Related Lists](#related-lists).

**Spectrum embeddings & search**

- [yHydra](https://gitlab.com/dacs-hpi/yHydra) - GPU open search tool that jointly embeds MS/MS spectra and peptides for error-tolerant searching in embedding space ([preprint](https://doi.org/10.1101/2021.12.01.470818)). `[CLI]` 🧪 🐧
- [SpecEncoder](https://github.com/lkytal/SpecEncoder) - Deep metric learning that embeds experimental and predicted MS/MS spectra for spectral-library, database, and hybrid peptide search ([paper](https://doi.org/10.1093/bioinformatics/btae220)). `[CLI]`
- [CNN-GNN (MSencoding)](https://github.com/KevinMcDonnell6/MSencoding) - Hybrid CNN-GNN model that predicts b- and y-ions for peptide ions in tandem MS spectra ([paper](https://doi.org/10.1021/acs.jproteome.2c00234)). `[CLI]`

**Biomarker & sample classification**

- [OmicLearn](https://github.com/MannLabs/OmicLearn) - Browser Streamlit app for ML biomarker discovery from proteomics and omics matrices, with classifiers and feature importance ([paper](https://doi.org/10.1021/acs.jproteome.2c00473)). `[GUI]`
- [BiomarkerML](https://github.com/anand-imcm/proteomics-ML-workflow) - Cloud WDL workflow for automated ML/DL biomarker discovery from proteomic matrices (nested CV, SHAP feature ranking, enrichment/PPI follow-up) ([preprint](https://doi.org/10.1101/2025.10.16.682839)). `[CLI]` 📦
- [ProteoNet](https://github.com/whisperH/ProteoNet) - CNN framework for classifying proteomics data rendered as MS-RGB images ([paper](https://doi.org/10.1016/j.isci.2024.111362)). `[CLI]`

### Prediction Services & Structure Models

> Services and frameworks that serve pretrained prediction models, and structure models used alongside MS data.

&#x1F4D6; _Guide:_ AI/ML in Proteomics _(planned)_

- [Koina](https://koina.wilhelmlab.org/) - Open service and API network that serves proteomics ML models for prediction and rescoring. `[API]` 📦
- [AlphaPeptDeep](https://github.com/MannLabs/alphapeptdeep) - Deep learning framework for building MS2, retention time, and collision cross section prediction models. `[CLI]` `[GUI]` `[API]`
- [AlphaFold](https://github.com/google-deepmind/alphafold) - Protein structure prediction; AlphaFold 3 is in a [separate repository](https://github.com/google-deepmind/alphafold3) with its own parameter terms. `[CLI]` 🐧

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Data Repositories & Standards

_Last Verified: Q4 2026_

> Public data repositories, community standards and controlled vocabularies, and tools that find and reuse deposited data. Converters and file tools are under [Data Formats & Conversion](#data-formats--conversion).

&#x1F4D6; _Guides:_ [File Format Cheat Sheet](guides/file-format-cheat-sheet.md) &middot; [Tool Compatibility Matrix](guides/compatibility-matrix.md)

**Repositories**

- [CPTAC / Proteomic Data Commons](https://pdc.cancer.gov/) - Repository for cancer proteogenomic datasets from the CPTAC program. `[API]`
- [iProX](https://www.iprox.cn/) - ProteomeXchange member repository in China for raw data, identifications and metadata.
- [jPOST](https://jpostdb.org/) - Japan-based ProteomeXchange environment with jPOSTrepo ([repository](https://repository.jpostdb.org/)) for data deposition and jPOSTdb for uniformly reprocessed results.
- [MassIVE](https://massive.ucsd.edu/) - Repository for MS proteomics data that supports reanalysis. `[API]`
- [Panorama Public](https://panoramaweb.org/home/wiki-page.view?name=panorama_public) - See [Targeted / SRM / PRM](#targeted--srm--prm).
- [PRIDE](https://www.ebi.ac.uk/pride/) - Repository for mass spectrometry proteomics data hosted at EMBL-EBI, and a founding member of the ProteomeXchange consortium. `[API]`
- [ProteomeXchange](https://www.proteomexchange.org/) - Consortium providing a single point of submission and access across major proteomics repositories. `[API]`
- [SingPro](https://singpro.idrblab.net/) - Knowledge base of single-cell proteomics studies (MS and flow cytometry) with raw data, experimental metadata, and protein expression profiles ([paper](https://doi.org/10.1093/nar/gkad830)).
- [TopRepo](https://github.com/toppic-suite/toprepo) - Top-down spectral repository of more than 12 million MS/MS spectra from 12 species, with Python scripts for processing them ([preprint](https://doi.org/10.64898/2026.02.20.707032)). 🧪
- [YPED](https://medicine.yale.edu/keck/nida/yped/) - Yale/NIDA Protein Expression Database: suite for LC-MS/MS, DIGE, iTRAQ/TMT, SILAC, LFQ, phospho localization, and MRM library workflows ([2007](https://doi.org/10.1021/pr070325f), [2015](https://doi.org/10.1016/j.gpb.2014.11.002)). `[GUI]`
- [π-MSNet](https://msnet.ncpsb.org.cn/) - AI-ready proteomics data portal for model training ([preprint](https://doi.org/10.64898/2026.04.13.718149)). `[API]`

**Standards**

- [HUPO-PSI Standards](https://www.psidev.info/) - Community data standards and controlled vocabularies, including mzML, [mzIdentML](https://www.psidev.info/mzidentml) with crosslinking and multi-spectrum extensions, and [mzTab](https://github.com/HUPO-PSI/mzTab) for tabular results ([paper](https://doi.org/10.1074/mcp.O113.036681); [mzIdentML paper](https://doi.org/10.1002/pmic.202300385)).
- [ProForma](https://www.psidev.info/proforma) - HUPO-PSI notation for proteoform and peptidoform sequences, with modifications, embedded in PSI file formats ([paper](https://doi.org/10.1021/acs.jproteome.1c00771)).

**Repository tools**

- [ppx](https://github.com/wfondrie/ppx) - Python interface to find and download files and metadata from ProteomeXchange repositories. `[API]`
- [PRIDE Chatbot](https://www.ebi.ac.uk/pride/chatbot/) - Chatbot for the PRIDE archive ([paper](https://doi.org/10.1002/pmic.202400005)). `[GUI]` `[API]`
- [PXAudit](https://github.com/LangeLab/PXAudit) - Command-line tool that audits PRIDE dataset metadata, scoring each study on a 7-tier FAIR ladder and a quantification-readiness tier, with results in a local SQLite database. `[CLI]`
- [pxseek](https://github.com/LangeLab/pxseek) - Python command-line tool and library to query, filter, and retrieve ProteomeXchange dataset metadata through its fetch, filter, and lookup commands, writing summary tables for dataset shortlisting. `[CLI]` `[API]`
- [usiGrabber](https://github.com/usiGrabber/usiGrabber) - Scalable framework that parses PRIDE mzIdentML data into a PostgreSQL database and downloads and exports spectra for ML-ready proteomics datasets ([preprint](https://doi.org/10.64898/2026.03.15.711873)).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Protein Databases & Knowledge Bases

_Last Verified: Q4 2026_

> Protein sequence, structure, family, function, enzyme, pathway, interaction, disease, and proteoform databases. Includes general biological knowledge bases beyond proteomics that proteomics analyses rely on. For data submission and reanalysis repositories see [Data Repositories & Standards](#data-repositories--standards).

### Sequence & Function Knowledge Bases

> Protein and gene sequence databases, orthology resources, and organism knowledge bases used to build search databases and annotate results.

- [APPRIS](https://appris.bioinfo.cnio.es/) - Selects principal protein isoforms per gene using structure, function, and conservation evidence, useful when building non-redundant proteomics search databases.
- [AureoWiki](https://aureowiki.med.uni-greifswald.de/Main_Page) - Pan-genome wiki for Staphylococcus aureus genes and proteins across key strains, with orthologue tables, expression data, and protein profiles ([paper](https://doi.org/10.1016/j.ijmm.2017.11.011)).
- [eggNOG](https://eggnogdb.org/) - Phylogeny-based orthologous groups and functional annotations across many species, with eggNOG-mapper for annotating new sequences ([paper](https://doi.org/10.1093/nar/gkaf1249)). `[CLI]`
- [Ensembl](https://www.ensembl.org/) - Integrates genome annotation across vertebrate and other eukaryotic species, providing gene, transcript, and protein sequences with cross-references used to map proteomics identifiers. `[API]`
- [GeneCards](https://www.genecards.org/) - Aggregates gene-centric genomic, transcriptomic, proteomic, and disease information for human genes from many integrated sources. 🎓
- [HGNC](https://www.genenames.org/) - Assigns approved, unique symbols and names for human genes and their protein products to provide stable identifiers for cross-referencing. `[API]`
- [InParanoiDB](https://inparanoidb.sbc.su.se/) - Ortholog groups with inparalogs for full-length proteins and Pfam domains across 640 species ([paper](https://doi.org/10.1016/j.jmb.2023.168001)). `[API]`
- [MoonDB](http://moondb.hb.univ-amu.fr/) - Predicted extreme multifunctional proteins (MoonGO) plus curated moonlighting entries for human and four model species ([paper](https://doi.org/10.1093/nar/gky1039)).
- [MoonProt](http://www.moonlightingproteins.org/) - Manually curated database of proteins with multiple independent functions ([paper](https://doi.org/10.1016/j.jmb.2026.169840)).
- [NCBI RefSeq](https://www.ncbi.nlm.nih.gov/refseq/) - Provides a curated, non-redundant collection of reference genomic, transcript, and protein sequences used for annotation and as proteomics search databases. `[API]`
- [OMA](https://omabrowser.org/oma/home/) - Orthology browser and tools (HOGs, OMA groups, OMAmer, OMArk) for comparative genomics across about 3,000 genomes ([paper](https://doi.org/10.1093/nar/gkad1020)). `[CLI]` `[API]`
- [OrthoDB](https://www.orthodb.org/) - Hierarchical catalog of orthologs across eukaryotes, prokaryotes, and viruses with evolutionary and functional annotations, plus custom ortholog inference through OrthoLoger ([paper](https://doi.org/10.1093/nar/gkae987)). `[API]`
- [OrthoInspector](https://bigest-icube.fr/orthoinspector/) - Orthology inference portal and software with precomputed databases across Archaea, Bacteria, Eukaryota, and viruses, plus phylogenetic-profile tools ([paper](https://doi.org/10.1093/nar/gky1068)). `[CLI]` `[API]`
- [PlasmoDB](https://plasmodb.org/) - VEuPathDB Plasmodium (malaria) portal with multi-omics searches including MS evidence, quantitative proteomics, and PTMs ([paper](https://doi.org/10.1093/nar/gkad1003)).
- [Proteome Quality Index (PQI)](http://pqi-list.org/) - Rates downloadable organism proteomes with a multi-metric 1 to 5 star score to help choose higher-quality FASTA search databases.
- [Proteome-pI 2.0](https://isoelectricpointdb2.mimuw.edu.pl/) - Precomputed isoelectric points for proteome-scale sequence sets, with in-silico protease digests for bottom-up planning ([paper](https://doi.org/10.1093/nar/gkab944)).
- [SubtiWiki](https://subtiwiki.uni-goettingen.de/v5/) - Community knowledge base for Bacillus subtilis genes, proteins, metabolites, structures, and mutant fitness, with a REST API ([paper](https://doi.org/10.1093/nar/gkae957)). `[API]`
- [TriTrypDB](https://tritrypdb.org/) - VEuPathDB kinetoplastid portal (Trypanosoma, Leishmania, and related) with genomes plus MS peptide evidence, quantitative proteomics, and PTM searches ([paper](https://doi.org/10.1371/journal.pntd.0011058)).
- [UniParc](https://www.uniprot.org/uniparc) - Maintains a non-redundant archive of protein sequences from public databases, retaining sequences removed from UniProtKB. `[API]`
- [UniProt](https://www.uniprot.org/) - Provides protein sequences and functional annotation through the manually reviewed Swiss-Prot and automatically annotated TrEMBL sections of UniProtKB. `[API]`
- [UniProt Proteomes](https://www.uniprot.org/proteomes) - Provides per-organism protein sets for species with sequenced genomes, used as reference search databases in proteomics (human reference proteome UP000005640). `[API]`
- [UniRef](https://www.uniprot.org/uniref) - Provides clustered sequence sets (UniRef100, UniRef90, UniRef50) that reduce redundancy for faster similarity searches and profile building. `[API]`
- [VectorBase](https://vectorbase.org/) - VEuPathDB component for invertebrate disease-vector genomes and functional genomics, including gene/protein pages and omics searches ([paper](https://doi.org/10.1093/nar/gkad1003)).
- [VEuPathDB](https://veupathdb.org/) - Portal for eukaryotic pathogen, vector, and host multi-omics data, including proteomes and search strategies across the EuPathDB family sites such as PlasmoDB, ToxoDB, and FungiDB ([paper](https://doi.org/10.1093/nar/gkad1003)).

> Note: UniProtKB holds proteins from reference proteomes, plus reviewed Swiss-Prot entries and entries of high biological relevance; other sequences remain searchable and downloadable in UniParc.

### Structure Databases

> Experimental and predicted protein structures, structural classifications, and disorder and membrane-protein resources.

- [AlphaFold Protein Structure Database](https://alphafold.ebi.ac.uk/) - Provides AlphaFold-predicted structures for hundreds of millions of proteins, developed by Google DeepMind and EMBL-EBI. `[API]`
- [CATH](https://www.cathdb.info/) - Classifies protein domain structures from the PDB into a hierarchy of class, architecture, topology, and homologous superfamily. `[API]`
- [DisProt](https://disprot.org/) - Curates experimentally validated intrinsically disordered proteins and regions with manual structural and functional annotations from the literature. `[API]`
- [ECOD](http://prodata.swmed.edu/ecod/) - Classifies protein domains from PDB and AlphaFold structures by evolutionary relationship, with Pfam-linked F-groups ([NAR](https://doi.org/10.1093/nar/gkae1029); [AFDB](https://doi.org/10.1371/journal.pcbi.1011586)).
- [EncoMPASS](https://encompass.ninds.nih.gov/) - Relates integral membrane protein structures from the PDB by sequence, fold, and symmetry relative to the membrane.
- [Membranome](https://biomembhub.org/membranome/) - Structural database of single-pass (bitopic) transmembrane proteins across six organisms, with membrane-positioned AlphaFold models and complex structures ([paper](https://doi.org/10.1002/pro.4318)).
- [MobiDB](https://mobidb.org/) - Annotates intrinsically disordered proteins and regions by combining curated annotations, indirect structural evidence, and sequence-based predictions. `[API]`
- [PDBe (Protein Data Bank in Europe)](https://www.ebi.ac.uk/pdbe/) - Provides the European wwPDB access point for macromolecular structures with search, analysis, and Mol\* visualization services. `[API]`
- [PhaSepDB](https://db.phasep.pro/) - Curated knowledge base of proteins that undergo liquid-liquid phase separation or form membraneless organelles, with experimental evidence for each entry ([paper](https://doi.org/10.1093/nar/gkaf973); [2022](https://doi.org/10.1093/nar/gkac783)).
- [PvaxDB](https://scfbio-iitd.res.in/PvaxDB/) - Structural repository of the Plasmodium vivax proteome with sequence/structure annotations (related [PvP01-DB](https://scfbio-iitd.res.in/PvP01/) for the PvP01 strain) ([paper](https://doi.org/10.1093/database/bay021)).
- [RCSB Protein Data Bank (PDB)](https://www.rcsb.org/) - Provides the US access point to experimentally determined 3D structures of proteins, nucleic acids, and complexes archived by the wwPDB. `[API]`
- [SCOP](https://www.ebi.ac.uk/pdbe/scop/) - Classifies protein domains of known structure into families, superfamilies, and folds based on structural and evolutionary relationships.
- [UniTmp](https://www.unitmp.org/) - Unified transmembrane-protein platform that merges HTP, PDBTM, TOPDB, and TOPDOM for topology, membrane-embedded structures, and conserved domain localization ([paper](https://doi.org/10.1093/nar/gkad897)).
- [wwPDB](https://www.wwpdb.org/) - Consortium that manages the single global Protein Data Bank archive and OneDep deposition system across RCSB PDB, PDBe, PDBj, BMRB, and EMDB (deposition requires validated experimental metadata via OneDep).

### Families, Domains & Ontologies

> Protein family, domain and motif classifications, and the ontologies used to annotate them.

- [ELM (Eukaryotic Linear Motif resource)](http://elm.eu.org/) - Annotates and predicts short linear motifs that mediate protein interactions and regulation in eukaryotic proteins. `[API]`
- [Gene Ontology (GO)](https://geneontology.org/) - Provides a controlled vocabulary and annotations describing protein molecular functions, biological processes, and cellular components. `[API]`
- [InterPro](https://www.ebi.ac.uk/interpro/) - Classifies proteins into families and predicts domains and functional sites by integrating signatures from multiple member databases. `[API]`
- [PANTHER](https://www.pantherdb.org/) - Classifies proteins by family, subfamily, molecular function, biological process, and pathway using phylogenetic trees. `[API]`
- [Pfam](https://www.ebi.ac.uk/interpro/entry/pfam/) - Provides protein families represented by multiple sequence alignments and hidden Markov models, browsed through InterPro.
- [PROSITE](https://prosite.expasy.org/) - Documents protein domains, families, and functional sites with patterns and profiles, complemented by ProRule annotation rules. 🎓
- [SMART](https://smart.embl.de/) - Identifies and annotates protein domains and analyzes domain architectures using manually curated domain models.
- [SUPERFAMILY](https://supfam.org/) - Annotates protein domains at the SCOP superfamily level with hidden Markov model libraries for sequenced genomes.

### Enzymes & Peptidases

> Enzyme, peptidase and protease-substrate databases, including cleavage-site and protein-termini resources.

- [BRENDA](https://www.brenda-enzymes.org/) - Provides enzyme functional data, including kinetic parameters, substrates, reactions, and source organisms, organized by EC number. `[API]`
- [CaspSites](https://www.caspsites.org/) - Database of experimentally observed human caspase 1 to 9 cleavage sites from N-terminomics, with queryable P4 to P4′ motifs ([paper](https://doi.org/10.1021/acs.jproteome.2c00620)).
- [CAZy](https://www.cazy.org/) - Classifies carbohydrate-active enzymes into sequence-based families that link sequence to structure, mechanism, and specificity.
- [MEROPS](https://www.ebi.ac.uk/merops/) - Classifies peptidases, their inhibitors, and substrates into a structure-based hierarchy of families and clans.
- [Proteasix](https://proteasix.dev.finki.ukim.mk/) - Peptide-centric knowledge base and predictor that links naturally occurring peptides to the proteases that cleave them ([paper](https://doi.org/10.1002/pmic.201200493)).
- [TopFIND](https://topfind.clip.msl.ubc.ca/) - Knowledge base of protein termini and protease processing across eight species, with TopFINDer and PathFINDer analysis tools ([paper](https://doi.org/10.1093/nar/gku1012)). `[API]`

### Pathways & Interactions

> Pathway databases and curated or MS-derived protein interaction and complex databases.

- [APID](http://apid.dep.usal.es) - Integrates experimentally validated protein-protein interactions across more than 1,100 organisms, with filters for binary and indirect evidence ([NAR](https://doi.org/10.1093/nar/gkw363); [2019](https://doi.org/10.1093/database/baz005)).
- [Arabidopsis Interactions Viewer (AIV) 2.0](https://bar.utoronto.ca/interactions2/) - Viewer for Arabidopsis protein-protein and protein-DNA interactions, with localization overlays ([paper](https://doi.org/10.1104/pp.18.01216)).
- [BioGRID](https://thebiogrid.org/) - Curates protein, genetic, and chemical interactions and post-translational modifications from published literature. `[API]`
- [BioPlex](https://bioplex.hms.harvard.edu/) - Proteome-scale AP-MS interactome networks for human HEK293T and HCT116 cells, with BioPlex Explorer and the BioPlexR and BioPlexPy packages ([Cell](https://doi.org/10.1016/j.cell.2021.04.011); [R/Py](https://doi.org/10.1093/bioinformatics/btad091)). `[API]`
- [Complex Portal](https://www.ebi.ac.uk/complexportal) - Provides manually curated macromolecular complexes for key model organisms, supplemented by machine-learning-predicted human complexes. `[API]`
- [CORUM](https://mips.helmholtz-muenchen.de/corum/) - Manually curated mammalian protein complexes with subunit, function, disease, and drug annotations ([paper](https://doi.org/10.1093/nar/gkae1033)). `[API]`
- [EcoCyc](https://ecocyc.org/) - Curated encyclopedia of E. coli K-12 MG1655 genes, proteins, reactions, and metabolic pathways, with omics analysis tools and a genome-scale flux model ([paper](https://doi.org/10.1128/ecosalplus.esp-0019-2024)). `[API]` 🎓
- [GeneMANIA](https://genemania.org/) - Predicts gene and protein function by integrating association networks from co-expression, interaction, and pathway data.
- [hu.MAP 3.0](https://humap3.proteincomplexes.org/) - Atlas of human protein complexes from machine-learning integration of mass spectrometry experiments, also deposited in the Complex Portal.
- [HuRI](https://interactome-atlas.org/) - Binary human protein interactome from systematic yeast two-hybrid screening ([paper](https://doi.org/10.1038/s41586-020-2188-x)).
- [IntAct](https://www.ebi.ac.uk/intact/) - Provides molecular interactions from literature curation and direct submissions, and produces the Complex Portal. `[API]`
- [KEGG](https://www.genome.jp/kegg/) - Provides manually drawn pathway maps linking genes and proteins to metabolism, signaling, and disease. `[API]` 🎓
- [MINT](https://mint.bio.uniroma2.it/) - Stores experimentally verified protein-protein interactions curated from the literature, as part of the IMEx consortium with IntAct.
- [PathBank 2.0](https://pathbank.org/) - Pathway database for model organisms, with UniProt-linked proteins, enrichment analysis, and mapping of proteomics and transcriptomics data ([paper](https://doi.org/10.1093/nar/gkad1041)). 🎓
- [Pathway Commons](https://www.pathwaycommons.org/) - Aggregates pathway and molecular interaction data from many source databases into a single resource queryable in BioPAX format. `[API]`
- [PICKLE](http://www.pickle.gr/) - Meta-database of direct human and mouse protein-protein interactions, integrating IntAct, BioGRID, and HPRD with ontology-based normalization ([paper](https://doi.org/10.1093/bioinformatics/btaa1070); [earlier paper](https://doi.org/10.1371/journal.pone.0186039)).
- [PPIDomainMiner](https://ppidm.loria.fr/) - Infers Pfam-Pfam domain-domain interactions from multiple protein-protein interaction sources, with Gold, Silver, and Bronze confidence tiers ([paper](https://doi.org/10.1371/journal.pcbi.1008844); [Zenodo](https://doi.org/10.5281/zenodo.4880347)).
- [PSINDB](https://psindb.itk.ppke.hu/) - Curated human postsynaptic binary protein-protein interaction database, with binding regions, structural features, and disease annotations ([paper](https://doi.org/10.1093/database/baac007)).
- [Reactome](https://reactome.org/) - Provides curated, peer-reviewed biological pathways with tools for visualization and enrichment analysis. `[API]`
- [SIGNOR](https://signor.uniroma2.it/) - Stores manually curated causal signaling interactions, including phosphorylation events, as customizable directional networks. `[API]`
- [STRING](https://string-db.org/) - Known and predicted protein associations, including functional, physical, and directional regulatory networks, with enrichment and clustering ([paper](https://doi.org/10.1093/nar/gkae1113)). `[API]`
- [Tabloid Proteome](https://iomics.ugent.be/tabloidproteome) - Infers protein functional associations from co-occurrence across public mass spectrometry proteomics datasets ([paper](https://doi.org/10.1093/nar/gkx930)).
- [TrypsNetDB](https://2025.trypsnetdb.org/) - Trypanosomatid protein-protein interaction database that integrates co-fractionation mass spectrometry and orthology-transferred interactions across about 20 organisms ([paper](https://doi.org/10.1371/journal.pntd.0005368)).
- [UniReD](https://bioinformatics.med.uoc.gr/unired/) - Literature-mined UniProt document clusters for known and novel human and mouse protein associations, with multi-query ranking ([NAR](https://doi.org/10.1093/nargab/lqaa005); [multi](https://doi.org/10.3390/ijms231911112)).
- [WikiPathways](https://www.wikipathways.org/) - Provides an open, community-curated collection of biological pathways available for download and enrichment analysis. `[API]`

### Disease, Drug & Target Knowledge Bases

> Disease, drug and target knowledge bases, including proteomics-derived drug-response and PTM-disease resources.

- [ChEMBL](https://www.ebi.ac.uk/chembl/) - Manually curated bioactivity data linking drug-like molecules to protein targets under a CC-BY-SA license. `[API]`
- [decryptM](https://www.proteomicsdb.org/decryptM) - ProteomicsDB web browser of dose- and time-resolved MS responses of phospho, ubiquitin, and acetyl PTMs to cancer drugs, with the analysis pipeline at [kusterlab/decryptM](https://github.com/kusterlab/decryptM) ([paper](https://doi.org/10.1126/science.ade3925)).
- [DisGeNET](https://www.disgenet.com/) - Integrates gene-disease and variant-disease associations. `[API]` 🎓
- [DrugBank](https://go.drugbank.com/) - Provides drug, drug-target, mechanism, and interaction data. `[API]` 🎓
- [OMIM](https://www.omim.org/) - Catalogs human genes and genetic disorders with curated gene-to-phenotype relationships from the biomedical literature. `[API]`
- [Open Targets Platform](https://platform.opentargets.org/) - Integrates genetic, omics, and literature evidence to score and prioritize therapeutic targets for diseases. `[API]`
- [Pharos](https://pharos.nih.gov/) - Presents target, disease, and ligand data from the Illuminating the Druggable Genome program with emphasis on understudied human proteins. `[API]`
- [PMADS](https://pmads-db.org/) - Database of curated and proteomics-inferred PTM–drug–disease associations linking modification sites to drug sensitivity contexts ([paper](https://doi.org/10.1093/nar/gkaf1033)).
- [ProTargetMiner](http://protargetminer.genexplain.com/) - Shiny library of anticancer-compound proteome signatures for 55 compounds in A549, with PLS-DA target deconvolution, based on PRIDE PXD009775 ([paper](https://doi.org/10.1038/s41467-019-13582-8)).
- [PTMD 2.0](http://ptmd.biocuckoo.cn/) - Manually curated database of disease-associated PTMs (~343k associations across 93 PTM types and ~2k diseases) with multi-resource protein annotations ([paper](https://doi.org/10.1093/nar/gkae850)).
- [Unknome](https://unknome.mrc-lmb.cam.ac.uk/) - Ranks protein families by how little is known about them, using weighted Gene Ontology evidence, to help prioritize understudied conserved proteins ([paper](https://doi.org/10.1371/journal.pbio.3002222)).

### Expression & Proteoform Atlases

> Protein expression, abundance and proteoform atlases from MS data, grouped by what they map; alphabetical within each group.

**Reference atlases & abundance**

- [Expression Atlas](https://www.ebi.ac.uk/gxa/home) - Provides gene and protein expression results across tissues, cell types, and conditions from curated RNA-seq and proteomics studies. `[API]`
- [HuBMAP Data Portal](https://portal.hubmapconsortium.org/) - NIH multi-organ spatial atlas of healthy human tissues including LC-MS proteomics and MSI alongside imaging and single-cell sequencing ([paper](https://doi.org/10.1038/s41556-023-01194-w)). `[API]`
- [Human Protein Atlas](https://www.proteinatlas.org/) - Maps human protein expression and subcellular localization across tissues, cells, organs, and blood using imaging, mass spectrometry, and transcriptomics. `[API]`
- [Human Proteome Map](http://www.humanproteomemap.org/) - Provides a draft map of human protein expression across adult and fetal tissues from the Kim et al. proteome study. 🎓
- [jMorp](https://jmorp.megabank.tohoku.ac.jp/) - Japanese multi-omics reference panel including nanoLC-MS plasma proteome profiles from ToMMo cohort volunteers (metabolome and genome layers also available) ([paper](https://doi.org/10.1093/nar/gkad978)).
- [Meltome Atlas](https://meltomeatlas.proteomics.wzw.tum.de/master_meltomeatlasapp/) - Interactive Shiny atlas of MS thermal proteome profiles across species and human cell lines ([paper](https://doi.org/10.1038/s41592-020-0801-4); [PRIDE PXD011929](https://www.ebi.ac.uk/pride/archive/projects/PXD011929)).
- [PaxDb](https://pax-db.org/) - Consensus absolute protein abundance reference (ppm) for healthy or wild-type proteomes across organisms and tissues, with datasets reprocessed in FragPipe ([paper](https://doi.org/10.1093/nar/gkaf1066)). `[API]`
- [ProteomicsDB](https://www.proteomicsdb.org/) - Provides a knowledge base of protein expression and related multi-omics measurements, and hosts the Prosit prediction service. `[API]`

**Tissue, fluid & cell atlases**

- [AHP DB (Aqueous Humor Proteomics)](https://ahp.augusta.edu/) - Reference LC-MS/MS proteome of human aqueous humor with clinical metadata ([paper](https://doi.org/10.1093/database/baae001)).
- [CCdb (Cell Cycle database)](https://slim.icr.ac.uk/cell_cycle/) - Interactive atlas of cell cycle-dependent MS protein and phosphosite abundance ([paper](https://doi.org/10.1038/s41467-025-57537-8)).
- [Human Blood Proteomics Atlas (HuBP)](https://protein-notebook.streamlit.app/) - Streamlit atlas of MS blood and plasma protein detectability, intensity, and reproducibility across sample-prep methods (~12k proteins) ([preprint](https://doi.org/10.1101/2025.05.15.654311)). 🧪
- [Human Salivary Proteome Wiki (HSP)](https://salivaryproteome.org/) - Community portal for MS-identified human salivary proteins (more than 1,000 unique proteins across studies, glands, and diseases), with curated annotations and downloadable abundance datasets ([paper](https://doi.org/10.1177/00220345211014432)).
- [Human Skin Atlas](https://skin.science/) - Spatially and cell-type-resolved MS proteomic atlas of healthy human skin across layers and cell types, with companion melanoma, psoriasis, and immune-cell datasets ([paper](https://doi.org/10.1038/s41467-020-19383-8)).
- [QCPA (Quantitative Cell Proteomic Atlas)](https://qcpa.mskcc.org/) - Pathway-scale targeted MS assay panels for abundance and PTM stoichiometry of human cell-signaling effectors. `[Targeted]`
- [ShinySperm](https://reproproteomics.shinyapps.io/ShinySperm/) - Interactive atlas of epididymal sperm MS proteomes with domains, maturation stages, and classifications; the multi-species companion is [ShinySpermKingdom](https://reproproteomics.shinyapps.io/ShinySpermKingdom/) ([paper](https://doi.org/10.1071/rd24079)).

**Disease atlases**

- [Alzheimer’s Disease Proteome Database](http://www.dementia-proteomes-project.manchester.ac.uk/Proteome/Search) - Searchable Bayesian browser of iTRAQ LC-MS protein expression across human brain regions in Alzheimer’s disease vs controls (PRIDE PXD008739) ([paper](https://doi.org/10.1038/s42003-018-0254-9)). `[TMT]`
- [BrainProt](https://www.brainprot.org/) - Omics knowledge base for human brain diseases with proteome/phosphoproteome maps (BDPM, IBPM), marker curation, and drug/clinical-trial browsing ([paper](https://doi.org/10.1021/acs.jproteome.4c00982)).
- [CancerProteome](http://bio-bigdata.hrbmu.edu.cn/CancerProteome/) - Curated MS cancer proteome and PTM atlas across 21 cancer types, with ~7.4k samples and abundance, PTM, clinical, and drug-sensitivity modules ([paper](https://doi.org/10.1093/nar/gkad824)).
- [Cell Model Passports](https://cellmodelpassports.sanger.ac.uk/) - Sanger DepMap hub for preclinical cancer models that hosts ProCan-DepMapSanger DIA/SWATH proteomes (PRIDE PXD030304) ([paper](https://doi.org/10.1016/j.ccell.2022.06.010)). `[API]`
- [Colorectal Cancer Atlas](https://www.coloncanceratlas.org/) - Integrated CRC genomic and proteomic atlas with reanalyzed label-free MS expression across tissues and cell lines ([paper](https://doi.org/10.1093/nar/gkv1097)).
- [COVIDpro](https://www.guomics.com/covidPro/) - Shiny resource for mining curated COVID-19 patient MS proteomics with DE, pathway, and severity-signature browsing ([paper](https://doi.org/10.1021/acs.jproteome.3c00092)).
- [CPPA](http://cppa.site/cppa/) - Interactive atlas of CPTAC MS proteomes and phosphoproteomes across cancer types (DE, survival, stage, site-level phospho) ([paper](https://doi.org/10.1021/acs.jproteome.2c00512)).
- [PanNDA](https://penglab.shinyapps.io/pannda/) - Interactive pan-neurodegeneration proteomics atlas from over 2,200 post-mortem brain samples across six diseases, covering whole and insoluble proteomes plus phospho- and ubiquitinomes ([paper](https://doi.org/10.1016/j.cell.2026.02.026)).

**Organism atlases**

- [BoMiProt](https://www.bomiprot.org/) - Manually curated bovine milk proteome (~10.6k proteins across whey, MFGM, and exosomes) with PTM, function, and structure annotations ([paper](https://doi.org/10.1016/j.jprot.2022.104696)).
- [Brewing Yeast Proteomics (Hefeweizen)](https://brewing-yeast-proteomics.ccbb.utexas.edu/) - Interactive shotgun-MS atlas of ale yeast (Wyeast 3068) protein dynamics across fermentation and serial repitching ([paper](https://doi.org/10.1093/g3journal/jkad293)).
- [CannabisDraftMap](https://www.cannabisdraftmap.org/) - Cannabis shotgun-MS draft proteome map and related multi-omics resources ([paper](https://doi.org/10.3390/ijms21030965)).
- [PPDB](http://ppdb.tc.cornell.edu/) - Curated Plant Proteome DataBase for Arabidopsis and maize with MS identifications, spectral counts, PTMs, and subcellular annotations ([paper](https://doi.org/10.1093/nar/gkn654)).
- [RiceProteomeDB (RPDB)](http://riceproteome.plantprofile.net/) - Web portal for storing, retrieving, and analyzing rice MS proteomics datasets, oriented to MaxQuant output, with a Docker image for self-hosting ([GitHub](https://github.com/dongu7610/Riceproteome)) ([paper](https://doi.org/10.1038/s41598-024-54151-4)).
- [Worm PES](https://www.yeastrc.org/wormpes/home.do) - C. elegans protein and proteoform abundance atlas across developmental stages, with downloadable spectra ([paper](https://doi.org/10.1007/s13361-015-1193-z)).

**Subcellular, secreted & vesicle**

- [EVpedia](https://evpedia.info/) - Integrated EV proteome, transcriptome, and lipidome database across prokaryotes and eukaryotes, with enrichment and network tools ([JEV](https://doi.org/10.3402/jev.v2i0.20384); [Bioinformatics](https://doi.org/10.1093/bioinformatics/btu741)).
- [MatrisomeDB](https://matrisomedb.org/) - Curated MS knowledge base of extracellular-matrix (matrisome) proteins across healthy and diseased human and mouse tissues, with peptide and PTM coverage maps ([paper](https://doi.org/10.1093/nar/gkac1009)).
- [MitoCarta3.0](https://www.broadinstitute.org/mitocarta) - Inventory of mammalian mitochondrial proteins from Bayesian integration of tissue mito MS, GFP tagging, and curation, with sub-organelle and MitoPathways annotations ([paper](https://doi.org/10.1093/nar/gkaa1011); [downloads](https://personal.broadinstitute.org/scalvo/MitoCarta3.0/)).
- [REMEMProt](https://rememprot.ciods.in/) - Curated human and mouse membrane-enriched MS proteome profiles with enrichment-method context, disease associations, and biomarker status ([paper](https://doi.org/10.26508/lsa.202302443)).
- [SEPDB](https://sysomics.com/SEPDB/) - Secreted-protein knowledge base integrating human, mouse, and rat secretory proteomics from serum, exosomes, and culture media, with localization and disease annotations ([paper](https://doi.org/10.1093/database/baae007)).
- [STEPdb](https://stepdb.eu/) - Manually curated subcellular topology and localization of E. coli polypeptides (strains K-12, BL21, EPEC), with downloadable proteome maps ([paper](https://doi.org/10.1074/mcp.O114.041137)).
- [SUBA5](https://suba.live/) - Arabidopsis subcellular localization database integrating MS, fluorescent tagging, PPI, and predictor data with SUBAcon consensus calls ([paper](https://doi.org/10.1093/nar/gkw1041)).
- [SubCellBarCode](https://lehtio-lab.se/subcellbarcode/) - MS fractionation resource and workflow mapping subcellular localization for ~12,400 genes across five cell lines, with a Bioconductor analysis package. `[API]`
- [Vesiclepedia](https://www.microvesicles.org/) - Manually curated repository of extracellular vesicle and particle molecular cargo (proteins, RNA, lipids, metabolites) across thousands of studies ([paper](https://doi.org/10.1093/nar/gkad1007)).

**Peptide & spectral resources**

- [Arabidopsis PeptideAtlas](https://peptideatlas.org/builds/arabidopsis/) - Uniformly reprocessed Arabidopsis PeptideAtlas (~597k peptides / ~18k canonical proteins) with PTM coverage and dark-proteome analysis ([paper](https://doi.org/10.1021/acs.jproteome.3c00536)). 🎓
- [Borrelia PeptideAtlas](https://peptideatlas.org/builds/borrelia/) - Uniformly reprocessed B. burgdorferi PeptideAtlas build across isolates B31, MM1, and B31-5A4 (~82k peptides) ([paper](https://doi.org/10.1038/s41597-024-04047-9)). 🎓
- [caAtlas](https://www.zhang-lab.org/caatlas/) - MS immunopeptidome atlas of human cancer, with ~311 cancer and ~707 non-cancer samples, open search of ~81.6M spectra, and HLA peptide browsing ([paper](https://doi.org/10.1016/j.isci.2021.103107)).
- [E. coli PeptideAtlas](https://peptideatlas.org/builds/ecoli/) - Pan-proteome PeptideAtlas build from 23.8M PSMs across 40 E. coli datasets ([paper](https://doi.org/10.1021/acs.jproteome.5c00902)). 🎓
- [GPMDB](https://gpmdb.thegpm.org/) - Global Proteome Machine Database of observed peptide and protein evidence from public tandem MS data reanalyzed with X!Tandem.
- [PeptideAtlas](https://peptideatlas.org/) - Multi-organism compendium of peptides from uniformly reprocessed tandem MS datasets; hosts [HUPO Human Plasma Proteome Project (HPPP) Data Central](https://peptideatlas.org/hupo/hppp/) and current Human Plasma builds. 🎓
- [ProteinExplorer](https://massive.ucsd.edu/ProteoSAFe/protein_explorer_splash.jsp) - Interactive MassIVE viewer mapping MassIVE-KB reanalysis evidence onto human proteins with coverage maps, functional sites, and spectrum provenance.
- [ProteomeTools](https://www.proteometools.org/) - TUM/JPT/SAP/Thermo synthetic human proteome resource (~576k precursors / 21.8M high-confidence spectra) with downloadable multi-CE spectral libraries (data also via ProteomicsDB/PRIDE) ([paper](https://doi.org/10.1038/nmeth.4153)).
- [SRMAtlas](https://srmatlas.org/) - Provides SRM/MRM measurements of natural and synthetic peptides to detect and quantify proteins across complete proteomes. `[Targeted]` 🎓
- [SWATHAtlas](https://swathatlas.org/) - ISB repository of community DIA/SWATH spectral assay libraries (OpenSWATH, Spectronaut, PeakView, Skyline formats) across species; hosts DIALib-QC ([landmark library](https://doi.org/10.1038/sdata.2014.31)). `[DIA]` 🎓

**Proteoform atlases**

- [Blood Proteoform Atlas](https://blood-proteoform-atlas.org/) - Provides a reference map of proteoforms across human hematopoietic cell types in blood and bone marrow.
- [Human Proteoform Atlas](https://human-proteoform-atlas.org/) - Provides a human proteoform resource descended from the Consortium for Top-Down Proteomics Proteoform Atlas.
- [Proteoform Atlas (CTDP)](https://atlas.topdownproteomics.org/) - Consortium for Top-Down Proteomics repository of experimentally observed proteoforms across organisms and datasets; the human-focused FAIR descendant is the Human Proteoform Atlas.

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Multi-Omics Integration

_Last Verified: Q4 2026_

> Tools for integrating proteomics with genomics, transcriptomics, and metabolomics. Focus on proteomics-centric or proteomics-aware integrations.

- [MOFA+ / MOFA2](https://biofam.github.io/MOFA2/) - Unsupervised factor-analysis framework that integrates multiple omics layers, including proteomics, into shared latent factors. `[GUI]` `[API]`
- [mixOmics](https://mixomics.org/) - R package of multivariate methods for omics exploration and integration, including the DIABLO supervised multi-omics framework. `[API]`
- [COSMOS](https://saezlab.github.io/cosmosR/) - Integrates phosphoproteomics, transcriptomics, and metabolomics with prior-knowledge networks to infer causal mechanistic hypotheses. `[API]` 🎓
- [OmicsAnalyst](https://omicsanalyst.ca/) - Web platform for statistical, visual, and network-based integration of multiple omics datasets. `[GUI]`
- [PaintOmics AI](https://paintomics.uv.es/) - Pathway painter for multi-omics data, including proteomics, on KEGG, Reactome and MapMan, with metabolite hub and class analyses and regulatory-omics modules ([paper](https://doi.org/10.1093/nar/gkac352)). `[GUI]`
- [Omics Playground](https://github.com/bigomics/omicsplayground) - Self-service Shiny and Docker platform for omics data ([paper](https://doi.org/10.1093/nargab/lqz019)). `[GUI]` 📦
- [LinkedOmics](https://www.linkedomics.org/) - Web portal to access and correlate multi-omics data, including CPTAC proteomics, across TCGA and CPTAC cancer cohorts.
- [iNetModels 2.0](https://inetmodels.com/) - Interactive database and visualization of multi-omics biological networks, with plasma proteomics networks and tissue and cancer gene co-expression networks ([paper](https://doi.org/10.1093/nar/gkab254)). `[API]`
- [cBioPortal](https://www.cbioportal.org/) - Cancer genomics portal with mutations, copy number, expression and clinical data, including CPTAC mass-spectrometry proteomes and phosphoproteomes ([paper](https://doi.org/10.1074/mcp.TIR119.001673)). `[API]`
- [CellMinerCDB](https://discover.nci.nih.gov/cellminercdb/) - Cancer cell-line browser that links drug response with genomics and NCI-60 SWATH-MS proteomes ([paper](https://doi.org/10.1093/nar/gkaf1230)). `[GUI]`
- [cProSite](https://cprosite.ccr.cancer.gov) - Interactive cancer proteogenomics browser ([paper](https://doi.org/10.26502/jbb.2642-91280119)). `[GUI]`
- [AART](https://github.com/saizhanglab/AART) - Cross-platform plasma proteomics translator between mass spectrometry, Olink and SomaScan using anchor-aware residual models ([preprint](https://doi.org/10.64898/2026.06.29.735313)). `[CLI]` 🧪
- [Flexynesis](https://github.com/BIMSBbioinfo/flexynesis) - Deep learning toolkit for bulk multi-omics integration with hyperparameter optimization and Captum integrated-gradients marker discovery ([paper](https://doi.org/10.1038/s41467-025-63688-5)). `[CLI]` `[API]` 🎓
- [Profiler](https://prism-profiler.univ-lille.fr/) - Web and desktop multi-omics platform that imports MaxQuant, DIA-NN, Spectronaut and FragPipe results for QC, differential analysis, machine learning and enrichment ([paper](https://doi.org/10.1093/bioinformatics/btaf644)). `[GUI]` 🎓
- [CKG (Clinical Knowledge Graph)](https://github.com/MannLabs/CKG) - Open-source platform with a knowledge graph of more than 16 million nodes that interprets clinical proteomics data against databases and literature ([paper](https://doi.org/10.1038/s41587-021-01145-6)). 📦

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Specialized Applications

_Last Verified: Q4 2026_

> Proteomics applied to specific fields: microbial communities (metaproteomics), genome annotation and variants (proteogenomics), and immunopeptidomics and other specialized applications.

### Metaproteomics

> Proteomics of microbial communities: analysis platforms, search-database construction and search, taxonomic and functional analysis, strain identification, and community data portals.

**Platforms & pipelines**

- [MetaPilot](https://metapilot.metaproteomicshub.org/) - Metaproteomics platform for identification, quantification, and taxonomic and functional annotation of DDA and DIA data, as a Windows desktop app and a Linux command-line runner ([source](https://github.com/cksakura/MetaPilot)). `[DDA]` `[DIA]` `[CLI]` `[GUI]` 🐧 🪟
- [MetaProteomeAnalyzer (MPA)](https://github.com/compomics/meta-proteome-analyzer) - Identifies proteins from metaproteomics MS/MS spectra with Comet, MS-GF+, and X!Tandem, and groups hits into taxonomic and functional meta-proteins. `[CLI]` `[GUI]`
- [MetaProD](https://github.com/mgtools/MetaProD) - Django-configurable LFQ/multiplexed metaproteomics pipeline with two-step search, multi-engine ID, and differential expression ([paper](https://doi.org/10.1021/acs.jproteome.2c00614)). `[GUI]`
- [glaDIAtor-nf](https://github.com/elolab/glaDIAtor-nf) - Nextflow workflow for metaproteomics DDA and DIA data on workstations and HPC clusters. `[DDA]` `[DIA]` `[CLI]` 📦

**Search databases & identification**

- [ProteoStorm](https://github.com/miinslin/ProteoStorm) - Multi-stage database search for large pan-microbial metaproteomics databases ([paper](https://doi.org/10.1016/j.cels.2018.08.009)). `[CLI]`
- [Blazmass / ComPIL](https://github.com/sandipchatterjee/blazmass_compil) - Java search engine with the ComPIL peptide and protein databases for large metaproteomic searches ([paper](https://doi.org/10.1186/s12864-016-2855-3)). `[CLI]`
- [MetaNovo](https://github.com/uct-cbio/proteomics-pipelines) - Pipeline that builds targeted UniProt search databases for metaproteomics from de novo sequence tags and probabilistic protein and taxon ranking ([paper](https://doi.org/10.1371/journal.pcbi.1011163)). `[CLI]` 📦
- [mPies](https://github.com/johanneswerner/mPies/) - Snakemake workflow to build metagenome/taxon-derived protein search databases and consensus taxonomic/functional annotations at the protein-group level ([paper](https://doi.org/10.1186/s13062-019-0253-x)). `[CLI]`
- [MAPLE](http://maple.rx.umaryland.edu/) - Windows pipeline that builds a gut-metaproteome search space without matched metagenomes and runs peptide-centric taxonomic and GO enrichment ([paper](https://doi.org/10.1021/acs.jproteome.1c00114)). `[GUI]` 🪟
- [MegaPX](https://github.com/rki-mf2/MegaPX) - Multi-index tool that assigns de novo peptide sequences to large protein databases with an IBF index ([paper](https://doi.org/10.1093/bioinformatics/btag134)). `[CLI]` 🐧
- [metaSpectraST](https://github.com/bravokid47/metaSpectraST) - Unsupervised SpectraST-based MS/MS spectrum clustering for database-independent metaproteomic quantitative profiling and sample comparison ([paper](https://doi.org/10.1186/s40168-023-01602-1)). `[CLI]`
- [Cobia](https://github.com/bertrand-lab/cobia) - Mechanistic Python model of peptide cofragmentation risk in metaproteomics that scores identification and quantification bias ([paper](https://doi.org/10.1021/acs.jproteome.9b00144)). `[API]`

**Taxonomic & functional analysis**

- [Unipept](https://unipept.ugent.be/) - Taxonomic and functional analysis of metaproteomics peptides, including semi-tryptic and non-tryptic peptides ([paper](https://doi.org/10.1021/acs.jproteome.4c00848)). `[CLI]` `[GUI]` `[API]`
- [Peptonizer2000](https://github.com/unipept/Peptonizer2000) - Graphical-model taxonomic inference for metaproteomics that combines search-engine peptide scores with Unipept peptide-taxon maps and reports confidence scores ([paper](https://doi.org/10.1021/acs.jproteome.5c00567)). `[CLI]`
- [ProteoDUDes](https://github.com/pirovc/dudes) - Taxonomic profiling for metaproteomics that extends DUDes with false-positive reduction over Unipept/DIAMOND-style annotations ([preprint](https://doi.org/10.64898/2026.06.29.734936)). `[CLI]`
- [MetaUmbra](https://github.com/byemaxx/MetaUmbra) - Genome-level presence inference from metaproteomic peptide lists, combining unique and shared peptide evidence into p- and q-values for candidate genomes or MAGs ([paper](https://doi.org/10.1016/j.mcpro.2026.101714)). `[CLI]` `[GUI]`
- [NovoLign](https://github.com/hbckleikamp/NovoLign) - DIAMOND alignment of de novo sequenced peptides for metaproteomic taxonomic profiling, database-search QC, and reference-DB construction ([paper](https://doi.org/10.1093/ismeco/ycae121)).
- [ProteoClade](https://github.com/HeldLab/ProteoClade) - Python library for taxa-specific peptide assignment and quantification in multi-species and metaproteomic experiments, with targeted and de novo workflows ([paper](https://doi.org/10.1371/journal.pcbi.1007741)). `[API]`
- [pepFunk](https://github.com/northomics/pepFunk) - Peptide-centric KEGG functional enrichment for gut metaproteomes, run locally as an R Shiny app or through a hosted Shiny site ([paper](https://doi.org/10.1093/bioinformatics/btaa289)). `[GUI]`
- [MetaGOmics](https://meta.yeastrc.org/metagomics/home.do) - Annotates a metaproteome FASTA with Gene Ontology terms through UniProt BLAST searches ([paper](https://doi.org/10.3390/proteomes6010002)). `[GUI]`
- [MetaProSIP](https://openms.de/documentation/html/TOPP_MetaProSIP.html) - OpenMS TOPP tool for protein stable-isotope probing that reports relative isotope abundance and labeling ratios ([paper](https://doi.org/10.1021/pr500245w)). `[CLI]`

**Microbial strain identification**

- [MiCId](https://www.ncbi.nlm.nih.gov/CBBresearch/Yu/micid/index.html) - Identifies microorganisms from MS/MS spectra with statistical significance scores and detects antibiotic-resistance proteins ([paper](https://doi.org/10.1089/cmb.2023.0149)). `[GUI]`
- [Proteome2Infection](https://proteome2pathogen.com/) - Web apps that identify pathogens from LC-MS/MS peptide lists: bacteria and fungi, with expressed antimicrobial-resistance proteins (Proteome2Pathogen), and human viruses (Proteome2Virus, P4PP) ([P2P](https://doi.org/10.1016/j.ijmm.2019.151376), [P2V](https://doi.org/10.1016/j.jcvp.2023.100147), [P4PP](https://doi.org/10.1016/j.mcpro.2025.101004)). `[GUI]`
- [TaxIt](https://gitlab.com/mkuhring/TaxIt) - Iterative pipeline for untargeted strain-level identification from single-organism MS/MS of pathogens, with a species screen followed by strain proteomes and abundance weighting ([paper](https://doi.org/10.1021/acs.jproteome.9b00714)). `[CLI]`
- [NovoTax](https://github.com/mateuslab-prot/NovoTax) - Nextflow pipeline that identifies prokaryotic strains from raw MS proteomics via de novo sequencing and GTDB search, then builds a sample-specific protein FASTA ([preprint](https://doi.org/10.64898/2026.04.02.715787)). `[CLI]` 📦

**Data portals**

- [IBDMDB](https://ibdmdb.org/) - Multiomics portal for the HMP2 Inflammatory Bowel Disease study, with longitudinal stool metaproteomics alongside metagenomes, metatranscriptomes, and metabolomes ([paper](https://doi.org/10.1038/s41586-019-1237-9)).
- [Ocean Protein Portal](https://proteinportal.whoi.edu/) - WHOI ocean metaproteomics data-sharing portal with map and profile visualizations and a linked [METATRYP](https://metatryp.whoi.edu/) peptide taxonomic LCA ([paper](https://doi.org/10.1021/acs.jproteome.0c00382)).

### Proteogenomics

> Combining genomic or transcriptomic data with MS: sample-specific search databases, mapping and validating novel peptides, and databases of variant and non-canonical proteins.

**Platforms & pipelines**

- [Galaxy-P](https://galaxyp.org/) - Galaxy-based multi-omics platform with workflows for proteogenomic analysis. `[GUI]`
- [PASS](https://github.com/wupengomics/PASS) - Proteogenomics pipeline that rebuilds transcripts from RNA-seq, searches MS/MS with MS-GF+, and calls alternative splicing events from peptide alignments ([paper](https://doi.org/10.1002/pmic.201900041)). `[CLI]`
- [PPLine](https://sourceforge.net/projects/ppline/) - Python pipeline for single amino acid polymorphism, indel, and splice variant discovery from RNA-seq or exome data for proteogenomics ([paper](https://doi.org/10.1021/acs.jproteome.5b00490)). `[CLI]`

**Custom search databases**

- [customProDB](https://bioconductor.org/packages/customProDB) - R/Bioconductor package that builds sample-specific protein FASTAs from RNA-seq SNVs, indels, and novel splice junctions ([paper](https://doi.org/10.1093/bioinformatics/btt543)). `[API]`
- [ProteomeGenerator2](https://github.com/kentsislab/ProteomeGenerator2) - Snakemake proteogenomic pipeline that builds sample-specific protein FASTAs from genome and transcriptome variants (substitutions, indels, non-canonical ORFs and isoforms) for MS search ([paper](https://doi.org/10.1021/acs.jproteome.3c00005); [earlier paper](https://doi.org/10.1021/acs.jproteome.8b00295)). `[CLI]`
- [ProteoDisco](https://bioconductor.org/packages/ProteoDisco) - R/Bioconductor package for building custom protein-variant databases from genomic variants, splice junctions, fusion genes, and manual transcript sequences for proteogenomic search ([paper](https://doi.org/10.1093/bioinformatics/btab809)). `[API]`
- [moPepGen](https://github.com/TheBoutrosLab/package-moPepGen) - Generator of non-canonical peptides from genomic and transcriptomic variants (SNV/indel, fusion, splicing, circRNA, RNA editing) for proteogenomic search databases ([paper](https://doi.org/10.1038/s41587-025-02701-0)). `[CLI]`
- [Spritz](https://smith-chem-wisc.github.io/Spritz/) - Builds sample-specific proteoform search databases from RNA-seq, with sequence variants and UniProt or MetaMorpheus PTMs ([paper](https://doi.org/10.1021/acs.jproteome.0c00407)). `[CLI]` `[GUI]` 🪟
- [ProHap](https://github.com/ProGenNo/ProHap) - Builds haplotype-aware protein search databases from phased genotype panels (1KG/HRC/HPRC), with companion peptide annotator and prebuilt Zenodo FASTAs ([paper](https://doi.org/10.1038/s41592-024-02506-0)). `[CLI]`
- [vcf2prot](https://github.com/ikmb/vcf2prot) - Rust builder of sample-specific protein FASTAs from phased BCFtools/csq consequence VCFs and a reference proteome, with a Docker image ([preprint](https://doi.org/10.1101/2022.01.21.477084)). `[CLI]` 📦
- [PROTEOFORMER](https://github.com/Biobix/proteoformer) - Ribo-seq-driven proteogenomic pipeline that builds MS search FASTA or PEFF files of translated proteoforms, run from Galaxy or scripts ([paper](https://doi.org/10.1074/mcp.RA118.001218)). `[CLI]` `[GUI]`
- [µProteInS](https://github.com/Eduardo-vsouza/uproteins) - Proteogenomics pipeline that builds bacterial smORF databases from RNA-seq and validates novel microproteins by MS with spectrum-confidence filtering ([paper](https://doi.org/10.1093/bioinformatics/btac115)). `[CLI]`
- [pyGeno](https://github.com/tariqdaouda/pyGeno) - Python package for reference genomes and proteomes from Ensembl, with personalized sequences built from SNPs and indels ([paper](https://doi.org/10.12688/f1000research.8251.2)). `[API]`
- [Brownotate](https://github.com/LSMBO/Brownotate) - Pipeline and web app that generates a protein sequence database for a species ([paper](https://doi.org/10.1002/pmic.70094)). `[CLI]` `[GUI]`

**Peptide mapping & validation**

- [PepQuery](http://www.pepquery.org/) - Peptide-centric search of novel and known sequences against local or public MS/MS data, with PepQuery2 indexing PepQueryDB and ProteomeXchange ([earlier paper](https://doi.org/10.1101/gr.235028.118), [update](https://doi.org/10.1038/s41467-023-37462-4)). `[CLI]` `[GUI]`
- [PepCentric](https://peptidecentric.org/) - Web portal for peptide-centric searches of novel sequences against repository-scale indexed MS/MS spectra (~2.3B) for proteogenomic validation ([preprint](https://doi.org/10.1101/2025.02.24.639867)). `[GUI]` 🧪
- [proBAMsuite](https://www.psidev.info/probam) - Genome-coordinate representation of PSMs in the HUPO-PSI proBAM format, with Bioconductor proBAMr builders for SAM and BAM files for proteogenomic visualization ([paper](https://doi.org/10.1074/mcp.M115.052860)). `[API]`
- [PEXMap](https://github.com/deepanshicbg/PEXMap) - Exon-aware proteogenomic mapper that assigns MS/MS peptides to genes, transcripts, exons, and exon-exon junctions via 8-mer dictionaries ([preprint](https://doi.org/10.64898/2026.04.29.721330)). `[CLI]` 🧪
- [ChiMSource](https://github.com/umutcakir/chimsource) - Finds alternative genomic sources for MS chimeric and non-chimeric peptides via multi-frame translation, for frameshifting and mosaic translation studies ([preprint](https://doi.org/10.1101/2025.05.30.656965)). `[CLI]`
- [PgxSAVy](https://github.com/anuragraj/PgxSAVy) - Quality control and annotation of proteogenomic variant peptides after FDR, using a variant ambiguity score with isobaric and positional decoy checks ([paper](https://doi.org/10.1016/j.csbj.2023.12.033)). `[CLI]`
- [SMAP](https://smap.shinyapps.io/smap/) - Sample Matching in Proteogenomics: verifies and corrects proteome-genome sample IDs from variant-peptide quantities and VCF genotypes, as a Shiny app and a [Perl CLI](https://github.com/UND-Wanglab/SMAP) ([paper](https://doi.org/10.1038/s41467-022-28411-8)). `[CLI]` `[GUI]`
- [IsoPepTracker](https://www.isopeptracker.org/) - Web app that maps alternative-splicing / isoform differences to shotgun-detectable peptides for proteogenomic validation and protease selection. `[GUI]`
- [ProtView](https://github.com/SSPuliasis/ProtView) - In silico protease and multi-enzyme digest evaluator that maps peptides to protein and genome references, including splice junctions and isoform-unique peptides ([paper](https://doi.org/10.1021/acs.jproteome.3c00135)). `[CLI]`

**Variant & non-canonical protein databases**

- [CanProVar 2.0](http://canprovar2.zhang-lab.org/) - Human cancer proteome variation database with variant annotations ([paper](https://doi.org/10.1021/acs.jproteome.6b00505); [SJTU mirror](https://lilab.life.sjtu.edu.cn/canprovar2/new.html)).
- [CrypticProteinDB](https://www.maherlab.com/crypticproteindb) - Database of MS-supported non-canonical cancer ORFs from proteomes and immunopeptidomes across 14 cancer types, with epitope/neoantigen candidates ([paper](https://doi.org/10.1093/narcan/zcad024)).
- [iMPI](https://impi.omicsbio.info/) - Database of intron-retention microproteins in human tumors, with proteomic MS validation ([paper](https://doi.org/10.1002/pmic.70142)).
- [OpenProt](https://www.openprot.org/) - Proteogenomic resource of alternative ORFs, AltProts, and novel isoforms with Ribo-seq and MS evidence ([paper](https://doi.org/10.1093/nar/gkad1050)).
- [SmProt](http://bigdata.ibp.ac.cn/SmProt/) - Curates small proteins (<100 aa) and sORF products from Ribo-seq, literature, and MS across eight species, useful for microprotein / non-canonical search databases.

### Immunopeptidomics & Other Applications

> MHC-presented peptide (immunopeptidome) analysis, and smaller specialized applications such as paleoproteomics.

- [MHCquant](https://nf-co.re/mhcquant/) - Nextflow/nf-core pipeline for identifying and quantifying MHC-presented (immunopeptidomics) peptides, built on OpenMS ([paper](https://doi.org/10.1021/acs.jproteome.9b00313)). `[CLI]` 📦
- [BamQuery](https://bamquery.iric.ca/) - Quantifies RNA expression of MHC-I-associated peptides in bulk or single-cell RNA-seq to prioritize tumor antigens from immunopeptidomics ([paper](https://doi.org/10.1186/s13059-023-03029-1)). `[GUI]`
- [Immunolyser 2.0](https://immunolyser.erc.monash.edu/) - Web and Docker pipeline for peptide-centric immunopeptidomics analysis of length, motifs, clustering, and MHC binding, with murine support and MHC-TP haplotype prediction ([paper](https://doi.org/10.1016/j.csbj.2025.10.007)). `[GUI]` 📦
- [MhcVizPipe](https://github.com/CaronLab/MhcVizPipe) - HTML QC reports for MHC-I and MHC-II immunopeptidomes covering length, binders, and motifs via NetMHCpan and GibbsCluster ([paper](https://doi.org/10.1016/j.mcpro.2021.100178)). `[CLI]` `[GUI]`
- [MHCpLogics](https://github.com/PurcellLab/MHCpLogics) - Interactive unsupervised clustering and visualization of MS immunopeptidomes for HLA allotype motif deconvolution ([paper](https://doi.org/10.1093/bib/bbae087)). `[GUI]`
- [PAMPA](https://github.com/touzet/pampa) - ZooMS/paleoproteomics suite for taxonomic identification from MALDI peptide mass fingerprints using collagen marker tables ([paper](https://doi.org/10.1021/acs.jproteome.5c00389)). `[CLI]`

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

## Deprecated & Legacy

> Tools and resources that have been superseded by newer versions, archived, or are no longer actively maintained. Entries name a successor where one exists.

- [aLFQ](https://cran.r-project.org/package=aLFQ) - R package for absolute label-free protein abundance estimation with cross-validation error estimates. No successor: archived on CRAN on 2026-05-14.
- [COSS](https://github.com/compomics/COSS) - Spectral library search with MSROBIN and cosine scoring ([paper](https://doi.org/10.1021/acs.jproteome.9b00743)). No successor: repository archived by its owner on 2025-05-08.
- [DBToolkit](https://github.com/compomics/dbtoolkit) - CompOmics GUI and Java API to merge, shuffle, truncate, and convert protein FASTA into peptide-centric search databases. No successor: archived by its owner on 2025-05-08.
- [DeepMass:Prism](https://github.com/verilylifesciences/deepmass) - Deep learning predictor of MS/MS fragment intensities ([paper](https://doi.org/10.1038/s41592-019-0427-6)). Superseded by [MS2PIP](https://github.com/compomics/ms2pip): Prism ran only as a Google Cloud service, and its repository was archived by its owner on 2025-03-18; MS2PIP and Prosit (through Koina) predict MS/MS intensities today.
- [ibaqpy](https://github.com/bigbio/ibaqpy) - SDRF-driven iBAQ, rIBAQ, and ppb absolute quantification from quantms.io feature tables, with normalization and batch correction. Superseded by [mokume](https://github.com/bigbio/mokume): its functions moved to the library, and the repository archived on 2026-09-16. Last version v0.0.4 (2025).
- [iMonDB](https://github.com/bittremieux/iMonDB) - Java suite that extracts and stores instrument parameters for longitudinal QC ([paper](https://doi.org/10.1021/acs.jproteome.5b00127)). No successor: repository archived by its owner on 2025-01-09.
- [LuciPHOr2](http://luciphor2.sourceforge.net/) - Target-decoy site localization for generic modifications with false localization rate estimation from tandem MS data. Superseded by [onsite](https://github.com/bigbio/onsite): onsite is the maintained successor, and LuciPHOr2 has had no update since 2020.
- [M2Lite](https://europepmc.org/article/pmc/4206089) - Converter of Proteome Discoverer .msf results to mzIdentML. No successor: its Bitbucket repository, the only source of the code and binaries, no longer exists.
- [MetaLab](https://imetalab.ca/) - Automated platform for metaproteomic identification, quantification, and taxonomic and functional annotation of DDA and DIA data. Superseded by [MetaPilot](https://metapilot.metaproteomicshub.org/): development discontinued at the University of Ottawa.
- [moFF](https://github.com/compomics/moFF) - MS1 apex intensity extraction with match-between-runs ([paper](https://doi.org/10.1038/nmeth.4075)). No successor: repository archived by its owner on 2024-11-21. Last version v2.0.3 (2019).
- [Morpheus](https://cwenger.github.io/Morpheus/) - Lightweight high-resolution MS/MS database search with simple matching scores ([paper](https://doi.org/10.1021/pr301024c)). Superseded by [MetaMorpheus](https://github.com/smith-chem-wisc/MetaMorpheus): the fuller successor from the same lineage.
- [MSPLIT-DIA](https://doi.org/10.1038/nmeth.3655) - Untargeted peptide identification in DIA data with spectral libraries. No successor: no tool page remains, only the paper's supplementary download.
- [neXtProt](https://www.expasy.org/archives/nextprot) - Integrated human protein sequence, expression, PTM, and variant knowledgebase, with a peptide uniqueness checker. Superseded by [UniProt](https://www.uniprot.org/): neXtProt ended its services in 2024; peptide uniqueness checks continue offline in [pepx](https://github.com/calipho-sib/pepx).
- [nf-core/proteomicslfq](https://github.com/nf-core/proteomicslfq) - Nextflow label-free quantification pipeline with OpenMS and MSstats. No successor: repository archived by its owner on 2026-02-28.
- [PAnDA](https://proteome.gs.washington.edu/software/panda/) - Iterative MS/MS acquisition that targets features found in earlier runs on Thermo instruments ([paper](https://doi.org/10.1021/pr800828p)). No successor: last release in 2009, with no later maintenance. Last version v2.02 (2009).
- [PRIDE Inspector](https://github.com/PRIDE-Archive/pride-inspector) - Java desktop viewer and QC for ProteomeXchange submissions (mzML, mzIdentML, mzTab, PRIDE XML). No successor: archived by its owner on 2024-06-23.
- [ProCon](https://www.mpc.ruhr-uni-bochum.de/mpc/software/legacy/index.html.en) - Converter of Sequest, Comet, Proteome Discoverer 1.x, and ProteinScape results to mzIdentML and PRIDE XML ([paper](https://doi.org/10.1016/j.jprot.2015.06.015)). No successor: a legacy project that is no longer pursued.
- [ProLuCID](http://fields.scripps.edu/downloads.php) - SEQUEST-like peptide search engine from the Yates lab ([paper](https://doi.org/10.1016/j.jprot.2015.07.001)). No successor: the download page no longer serves the tool.
- [ProteoAnnotator](https://github.com/PGB-LIV/mzidlib) - Toolkit for integrating MS-based proteomic evidence, with the IPeak multi-search and Percolator pipeline ([ProteoAnnotator](https://doi.org/10.1002/pmic.201400265), [IPeak](https://doi.org/10.1002/pmic.201400208)). No successor: the mzIdLib repository that holds its code says it is deprecated and no longer supported.
- [Proteus](https://github.com/bartongroup/Proteus) - R package for downstream analysis of MaxQuant evidence files. Superseded by [MaxQuant](https://maxquant.org/) MaxLFQ: no longer in active development; the authors advise against its evidence-level aggregation and recommend MaxLFQ intensities from proteinGroups.txt, or Proteome Discoverer and Spectronaut output.
- [protExpress](https://github.com/NCIP/prot-express) - Java tool for proteomics protocol and experiment management that creates eXperimental Archive (XAR) files. No successor: repository archived by its owner on 2026-06-18; the page says it is no longer maintained.
- [qPhos](http://qphos.cancerbio.info/) - Curated quantitative human phosphoproteome dynamics with kinase-activity annotation ([paper](https://doi.org/10.1093/nar/gky1052)). Superseded by [qPTM](https://qptm.omicsbio.info/): qPhos was upgraded into qPTM, which covers phosphorylation and eleven other PTM types.
- [RforProteomics](https://bioconductor.org/packages/release/data/experiment/html/RforProteomics.html) - Code, data and vignettes reproducing the Gatto and Christoforou proteomics-in-R tutorials. No successor: the package has been removed from Bioconductor.
- [SafeQuant](https://github.com/eahrne/SafeQuant) - R toolbox for post-processing Progenesis LFQ and Scaffold TMT output ([paper](https://doi.org/10.1021/acs.jproteome.6b00066)). No successor: removed from CRAN on 2020-04-09.
- [Scribe](https://www.searlelab.org/software/scribe/) - DDA spectral-library search against Prosit-style predicted libraries with Percolator FDR and interference-aware label-free quantification. Superseded by [EncyclopeDIA](https://bitbucket.org/searleb/encyclopedia): merged into it.
- [synapter](https://github.com/lgatto/synapter) - Bioconductor pipeline for identification and quantitation of Waters Synapt MSE and HDMSE runs ([paper](https://doi.org/10.1021/pr300776t)). No successor: repository archived by its owner on 2025-12-23.

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

---

## Community & Organizations

_Last Verified: Q4 2026_

> Professional societies, community channels, conferences, and organizations.

- [ASMS (American Society for Mass Spectrometry)](https://www.asms.org/) - Mass spectrometry society, publisher of the Journal of the American Society for Mass Spectrometry (JASMS) and host of the annual ASMS Conference.
- [BioInfra.Prot](https://www.denbi.de/network/bioinformatics-for-proteomics-bioinfra-prot) - de.NBI service center for MS proteomics/lipidomics bioinformatics consulting, training, and tools (LIFS; RUB/Borstel/Vienna).
- [Biostars](https://www.biostars.org/) - Question-and-answer forum for bioinformatics, with threads on proteomics data analysis.
- [C-HPP (Chromosome-centric Human Proteome Project)](https://hupo.org/chpp/) - HUPO Human Proteome Project initiative organizing chromosome teams to complete high-stringency detection and functional annotation of the human proteome.
- [EuBIC-MS](https://eubic-ms.org/) - European Bioinformatics Community for Mass Spectrometry, alternating each year between a conference and a hackathon.
- [EuPA (European Proteomics Association)](https://eupa.org/) - Federation of 23 European national proteomics societies supporting research, education, and training.
- [HUPO (Human Proteome Organization)](https://hupo.org/) - International organization coordinating global proteomics, the Human Proteome Project, and the annual HUPO World Congress.
- [r/bioinformatics](https://www.reddit.com/r/bioinformatics/) - Reddit community for bioinformatics and computational biology, including proteomics data analysis questions.
- [r/massspectrometry](https://www.reddit.com/r/massspectrometry/) - Reddit community for mass spectrometry discussion spanning proteomics, metabolomics, and instrumentation.
- [r/proteomics](https://www.reddit.com/r/proteomics/) - Reddit community for questions and discussion on proteomics methods, tools, and literature.
- [Single-Cell Proteomics Conference](https://single-cell.net/) - Annual meeting on single-cell proteomics since 2018, with talk videos on its site.
- [The Proteoform Alliance](https://proteoforms.org/) - Nonprofit community for proteoform analysis, standards, and the Human Proteoform Project.
- [US HUPO](https://us-hupo.org/) - US national proteomics society with an annual conference.

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

---

## Research Labs & Software Portals

_Last Verified: Q4 2026_

> Entry points to labs and organizations that maintain multiple MS-computational tools. Individual tools are listed under their workflow sections; this section is for discovering a lab's whole set of tools.

- [bigbio](https://github.com/bigbio) - Open-source org for scalable proteomics workflows and standards (quantms / quantmsdiann, SDRF metadata, pmultiqc, quantms.io).
- [CCMS (UCSD)](https://massive.ucsd.edu/) - See [Identification](#identification).
- [CompOmics](https://www.compomics.com/) - Martens lab (UGent/VIB) software hub: PeptideShaker, SearchGUI, MS²PIP, DeepLC, MS²Rescore, Unipept, ThermoRawFileParser ([docs](https://compomics.github.io/), [GitHub](https://github.com/compomics)).
- [Expasy](https://www.expasy.org/) - SIB portal listing more than 160 protein, proteomics and bioinformatics databases and tools.
- [Guo Lab (guomics)](https://github.com/guomics-lab) - Tiannan Guo group tools and resources spanning DIA workflows, clinical proteomics, and data portals ([guomics.com](https://guomics.com/)).
- [Gygi Lab](https://gygi.hms.harvard.edu/software.html) - Harvard software portal (AScore, Real-Time Search / Tomahto / GoDig, PIXL, BioPlex Explorer, Monocle, and related utilities).
- [Heck Lab](https://www.hecklab.com/software/) - Utrecht biomolecular MS/proteomics software portal (XlinkX PD nodes, PhosphoDB, and related tools).
- [IMP PD-Nodes](https://pd-nodes.org/) - Institute of Molecular Pathology (Mechtler) collection of Thermo Proteome Discoverer nodes (MS Amanda, MS Annika, and related tools). 💰
- [Kuster Lab](https://www.mls.ls.tum.de/proteomics/home/) - TUM Proteomics and Bioanalytics software and resources (ProteomicsDB contributions, CurveCurator, and related tools) ([GitHub](https://github.com/kusterlab)).
- [Lange Lab](https://github.com/LangeLab) - Quantitative proteomics, proteoform and PTM analysis tools (SQuAPP, HarmonizePy, pepVet, RoLiM, PXAudit, pxseek).
- [Lehtiö Lab](https://github.com/lehtiolab) - Clinical proteomics and systems biology software (SubCellBarCode and related analysis packages).
- [MacCoss Lab](https://skyline.ms/) - University of Washington hub for Skyline, Panorama, and related targeted / quantitative proteomics desktop and server tools.
- [Mann Labs](https://github.com/MannLabs) - Max Planck and Copenhagen software group (AlphaPept, AlphaPeptDeep, AlphaTims, directLFQ, alphapepttools, and related packages).
- [MaxQuant (Cox Lab)](https://maxquant.org/) - See [Discovery Proteomics](#discovery-proteomics).
- [Nesvilab](https://nesvilab.org/) - Nesvizhskii lab portal for FragPipe, MSFragger, IonQuant, Philosopher, PTM-Shepherd, MSBooster, and related tools; includes [MSFragger/Philosopher PD Nodes](http://www.nesvilab.org/PD-Nodes/) ([GitHub](https://github.com/Nesvilab)).
- [Noble Lab](https://github.com/Noble-Lab) - University of Washington computational biology tools for proteomics ML and DIA (Carafe, Percolator-related work, and related projects).
- [OpenMS](https://www.openms.de/) - See [Pipelines & Frameworks](#pipelines--frameworks).
- [Orsburn Lab](https://www.orsburnlab.org/orsburn-lab-software) - Single-cell and pharmacology MS software hub (DIDAR QC, SCPViz, cell-cycle stripper, TIMS Folding, and related utilities) ([GitHub](https://github.com/OrsburnLab-Pitt)).
- [Payne Lab](https://github.com/PayneLab) - Computational proteomics education and methods (ProteomicsEducation tutorials, NIFty, and related packages).
- [pFind Studio](https://pfind.ict.ac.cn/) - ICT/CAS proteomics software suite (pFind/Open-pFind, pLink, pGlyco, pNovo) ([GitHub](https://github.com/pFindStudio)).
- [PNNL Computational Mass Spectrometry](https://github.com/PNNL-Comp-Mass-Spec) - Pacific Northwest National Laboratory tools for MS informatics (Informed-Proteomics, MASIC, and related projects).
- [R for Mass Spectrometry](https://github.com/rformassspectrometry) - See [Pipelines & Frameworks](#pipelines--frameworks).
- [Rappsilber Lab](https://www.rappsilberlab.org/) - Cross-linking MS software (xiSEARCH, xiVIEW, and related XL-MS tools) ([GitHub](https://github.com/Rappsilber-Laboratory)).
- [Röst Lab](https://github.com/Roestlab) - OpenSWATH / DIAlignR and related OpenMS-centric targeted and DIA analysis tools.
- [Schweppe Lab](https://github.com/SchweppeLab) - Real-time MS and instrument-software research tools (Corona and related projects) ([docs](https://schweppelab.github.io/)).
- [Slavov Lab](https://scp.slavovlab.net/) - See [Single-Cell Proteomics](#single-cell-proteomics).
- [Smith Lab (UW–Madison)](https://smith.chem.wisc.edu/) - MetaMorpheus, FlashLFQ, ProteoformSuite, mzLib, and related open-source search/quant tools ([GitHub](https://github.com/smith-chem-wisc)).
- [Statistical Biotechnology (Käll Lab)](https://github.com/statisticalbiotechnology) - KTH group behind Percolator, triqler, diffacto, quandenser, and related identification/quant statistics ([Percolator](https://github.com/percolator/percolator)).
- [Vitek Lab](https://github.com/Vitek-Lab) - Quantitative proteomics statistics packages (MSstats, MSstatsTMT, and related packages) ([msstats.org](https://msstats.org/)).
- [Wilhelm Lab](https://github.com/wilhelm-lab) - ProteomicsDB / Oktoberfest / Koina-related ML and resource development ([ProteomicsDB](https://www.proteomicsdb.org/), [Koina](https://koina.wilhelmlab.org/)).
- [Zhang Lab (MD Anderson)](https://github.com/bzhanglab) - Bing Zhang lab tools for proteomics, proteogenomics, and network analysis (LinkedOmics, PepQuery, XL-Ranker, and related projects).

<!-- More entries welcome. See CONTRIBUTING.md -->

**[&uarr; Back to Contents](#contents)**

---

## Guides & Workflows

This repository has two companion directories for content that goes beyond a link list:

| Directory    | What it contains                                                                              | Browse                      |
| ------------ | --------------------------------------------------------------------------------------------- | --------------------------- |
| `guides/`    | Opinionated expert deep-dives, decision trees, comparison tables, and mini-guides (500 words) | [All Guides](guides/)       |
| `workflows/` | Practitioner start-to-finish pipelines with Nextflow/Snakemake snippets                       | [All Workflows](workflows/) |

**Published guides:** [Beginner's Guide](guides/beginners-guide.md) &middot; [File Format Cheat Sheet](guides/file-format-cheat-sheet.md) &middot; [Tool Compatibility Matrix](guides/compatibility-matrix.md)

**Planned guides:** Starter Packs &middot; DIA Tools Comparison

**Published workflows:** [Label-Free DDA](workflows/label-free-dda.md)

**Planned workflows:** DIA Analysis &middot; Phosphoproteomics &middot; Single-Cell

Want to write a guide? See [Writing a guide](CONTRIBUTING.md#writing-a-guide) or [Writing a workflow](CONTRIBUTING.md#writing-a-workflow) in CONTRIBUTING.md.

---

## Contributing

Contributions are welcome. Please read the [contribution guidelines](CONTRIBUTING.md) first.

Three tracks: **list entries** (tools, resources), **mini-guides** (500-word focused comparisons), and **full guides or workflows** (opinionated deep-dives or step-by-step pipelines).

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, [Zenteomics](https://github.com/zenteomics) has waived all copyright and related or neighboring rights to this work.

Two exceptions are not part of this dedication: the Zenteomics and Awesome Proteomics names and logos, including the files in `media/` and the website's brand files, are © Zenteomics, all rights reserved; and the [Code of Conduct](CODE_OF_CONDUCT.md) is adapted from the Contributor Covenant under CC BY-SA 4.0. Linked tools and resources keep their own licenses.

---

<p align="center">
  Maintained by <a href="https://github.com/zenteomics">Zenteomics</a><br>
  <sub>Quality over quantity. Judgment over aggregation. Honesty over completeness.</sub>
</p>

<p align="center">
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="GOVERNANCE.md">Governance</a> ·
  <a href="CODE_OF_CONDUCT.md">Code of Conduct</a> ·
  <a href="LICENSE">License</a>
</p>
