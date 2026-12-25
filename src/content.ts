import type { SiteContent } from './types'

export const content: SiteContent = {
  name: 'Vansh Jain',
  role: 'ML Engineer, Biosciences',
  location: 'Gurgaon',
  email: 'vanshjain2411@gmail.com',
  github: 'https://github.com/vanshjain-88',
  linkedin: 'https://www.linkedin.com/in/vansh-jain-759ab8303/',
  resume: './media/Vansh_Jain_Resume.pdf',
  about:
    'Final-year Computer Science and Biosciences undergraduate at IIIT Delhi, working across NLP, recommender systems, clinical forecasting and computational biology.',
  manifesto: [
    'I research and build',
    'intelligent systems,',
    'from deep learning',
    'and knowledge graphs',
    'to models that find',
    'patterns in biology',
    'and medicine.',
  ],
  stats: [
    { value: '10.8M', label: 'knowledge-graph triples in the recommender' },
    { value: '90.51%', label: 'hit rate on the KG-RAG ranking task' },
    { value: '80.74%', label: 'accuracy on claim check-worthiness' },
    { value: '19.7M', label: 'parameters in the Hindi GPT trained from scratch' },
  ],
  work: [
    {
      id: 'kg-rag',
      title: 'Knowledge graph recommender',
      year: '2026',
      summary:
        'Explainable recommendations over Amazon Electronics, with 53K+ entities and 10.8M graph triples.',
      detail:
        'A KG-RAG pipeline that retrieves multi-hop paths with beam search and A*, scores them with TransE, and asks Qwen2.5-14B to rank items from those paths. Hit Rate 90.51%, NDCG@10 94.67%.',
      tags: ['Python', 'PyTorch', 'Qwen2.5', 'vLLM', 'TransE'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/vanshjain-88/Knowledge-Graph-Based-Recommender-System',
        },
      ],
      study: {
        overview:
          'Most recommenders cannot say why they picked an item. This one reasons over a knowledge graph of Amazon Electronics and returns the path it followed, so every recommendation comes with an explanation.',
        metrics: [
          { value: '53K+', label: 'entities' },
          { value: '10.8M', label: 'graph triples' },
          { value: '90.51%', label: 'Hit Rate' },
          { value: '94.67%', label: 'NDCG@10' },
        ],
        sections: [
          {
            heading: 'Pipeline',
            points: [
              'Retrieve multi-hop paths from each user to candidate items with beam search and A*.',
              'Score every path with TransE embeddings so weak or implausible chains are dropped.',
              'Hand the surviving paths to Qwen2.5-14B, served with vLLM, which ranks the candidate items from that evidence.',
            ],
          },
          {
            heading: 'Data',
            body: 'Amazon Electronics, turned into a graph of users, items, brands and categories with 10.8M triples over 53K+ entities.',
          },
          {
            heading: 'Result',
            body: 'Hit Rate of 90.51% and NDCG@10 of 94.67% on the ranking task, with the reasoning path available for each recommendation.',
          },
        ],
      },
    },
    {
      id: 'sepsis',
      title: 'Sepsis organ forecast',
      year: '2026',
      summary:
        'Hour-by-hour forecasts of six SOFA organ scores on MIMIC-IV, with a public replay lab that uses simulated cases.',
      detail:
        'Group project for Computing for Medicine. I built the hybrid digital twin: GRU-D encoder, patient-history attention, per-organ heads, and the ensemble design. The locked blend beat LightGBM by 0.010 AUPRC. Real patient records stay off the public site.',
      tags: ['MIMIC-IV', 'GRU-D', 'LightGBM', 'SOFA'],
      links: [
        { label: 'Live site', href: 'https://cm-group03.netlify.app/' },
        { label: 'Presentation', href: './media/sepsis-presentation.pdf' },
      ],
      study: {
        overview:
          'A digital twin of the ICU patient: given the hours so far, forecast how each of six organ systems will score on SOFA. Built as a group project for Computing for Medicine, with a public replay lab that runs on simulated cases only.',
        metrics: [
          { value: '6', label: 'SOFA organ scores forecast' },
          { value: '+0.010', label: 'AUPRC over LightGBM' },
        ],
        sections: [
          {
            heading: 'My part',
            body: 'I built the hybrid digital twin and designed the ensemble.',
            points: [
              'GRU-D encoder, which handles the irregular sampling and missing values in ICU time series.',
              'Attention over the patient history.',
              'One prediction head per organ.',
              'The final blend, locked before evaluation.',
            ],
          },
          {
            heading: 'Data',
            body: 'MIMIC-IV. Real patient records stay off the public site; the replay lab uses simulated cases.',
          },
          {
            heading: 'Result',
            body: 'The locked blend beat a LightGBM baseline by 0.010 AUPRC on held-out data.',
          },
        ],
      },
    },
    {
      id: 'claim-check',
      title: 'Claim check-worthiness',
      year: '2026',
      summary:
        'A hybrid NLP ensemble that flags check-worthy social claims and predicts six rationality labels.',
      detail:
        'BERT, SVM, and Naive Bayes, combined by weighted probabilities after synonym replacement, back-translation, and case transforms. Training grew from 4,144 to 16,422 samples. Accuracy 80.74%, macro F1 0.7918.',
      tags: ['Python', 'PyTorch', 'BERT', 'SVM'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/vanshjain-88/Mate_CheckMate',
        },
      ],
      study: {
        overview:
          'Given a claim from social media, decide whether it is worth fact-checking and predict six rationality labels that explain why.',
        metrics: [
          { value: '80.74%', label: 'accuracy' },
          { value: '0.7918', label: 'macro F1' },
          { value: '16,422', label: 'training samples after augmentation' },
        ],
        sections: [
          {
            heading: 'Approach',
            points: [
              'A hybrid ensemble of BERT, an SVM and Naive Bayes, combined by weighted probabilities.',
              'Six rationality labels predicted alongside the check-worthiness decision.',
            ],
          },
          {
            heading: 'Data',
            body: 'Training grew from 4,144 to 16,422 samples using synonym replacement, back-translation and case transforms.',
          },
          {
            heading: 'Result',
            body: 'Accuracy of 80.74% and macro F1 of 0.7918.',
          },
        ],
      },
    },
    {
      id: 'hindi-gpt',
      title: 'Hindi GPT from scratch',
      year: '2026',
      summary:
        'A 19.7M-parameter decoder-only GPT trained on Hindi, with a custom BPE tokenizer.',
      detail:
        'Ten layers, causal multi-head attention, tied embeddings. A 5,000-token Hindi BPE vocabulary trained on 41,800 documents. Validation perplexity 41.50. Two transformer blocks were then fine-tuned for three-class review classification.',
      tags: ['Python', 'PyTorch', 'BPE', 'Transformers'],
      links: [
        { label: 'GitHub', href: 'https://github.com/vanshjain-88/Hindi_GPT' },
      ],
      study: {
        overview:
          'A small decoder-only language model for Hindi, written and trained from scratch, including the tokenizer, then adapted to a downstream classification task.',
        metrics: [
          { value: '19.7M', label: 'parameters' },
          { value: '41.50', label: 'validation perplexity' },
          { value: '5,000', label: 'BPE tokens' },
          { value: '41,800', label: 'training documents' },
        ],
        sections: [
          {
            heading: 'Model',
            points: [
              'Ten transformer layers with causal multi-head attention.',
              'Tied input and output embeddings.',
              'Custom byte-pair-encoding tokenizer with a 5,000-token Hindi vocabulary.',
            ],
          },
          {
            heading: 'Fine-tuning',
            body: 'Two transformer blocks were then fine-tuned for three-class review classification.',
          },
        ],
        figures: [
          {
            src: './media/hindi-gpt-curves.png',
            alt: 'Training and validation loss, and validation perplexity, over 5,000 steps',
            caption: 'Training and validation loss, and validation perplexity.',
          },
        ],
      },
    },
    {
      id: 'metro',
      title: 'Delhi Metro voice assistant',
      year: '2025',
      summary:
        'Hands-free Delhi Metro navigation with Whisper speech recognition and OpenTripPlanner routes.',
      detail:
        'Built during my internship at Kiwimesh Technologies. Station names are matched even in noisy audio. Speech-to-text accuracy above 95%. Multi-line route queries ran about 40% faster than the earlier path lookup.',
      tags: ['Python', 'Whisper', 'OpenTripPlanner'],
      links: [
        {
          label: 'Demo',
          href: 'https://drive.google.com/drive/folders/1UyvSF8WnIZ9YGKlar5OtIIoUqFUzm0oJ',
        },
      ],
      study: {
        overview:
          'Ask for a route out loud and get it back as speech. Built during my internship at Kiwimesh Technologies.',
        metrics: [
          { value: '95%+', label: 'speech-to-text accuracy' },
          { value: '~40%', label: 'faster multi-line route queries' },
        ],
        sections: [
          {
            heading: 'How it works',
            points: [
              'Whisper turns speech into text.',
              'Station names are matched even when the audio is noisy.',
              'OpenTripPlanner computes the route, which is read back as spoken guidance.',
            ],
          },
          {
            heading: 'Result',
            body: 'Speech-to-text accuracy above 95%. Multi-line route queries ran about 40% faster than the earlier path lookup.',
          },
        ],
      },
    },
  ],
  research: [
    {
      id: 'wavelet',
      title: 'Wavelet geometric tokenisers',
      year: 'Research',
      summary:
        'ImageNet-100 experiments that replace learned patch embeddings with Haar and Daubechies wavelet tokenisers.',
      detail:
        'A 6.77M-parameter backbone. Best wavelet variant, db4, reached 74.44% test top-1. The study compares wavelet tokens with raw pixels and with ResNet-50, ConvNeXt-Tiny, and DeiT-Small trained from scratch under the same protocol.',
      tags: ['PyTorch', 'Wavelets', 'ImageNet-100'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/vanshjain-88/A-Different-Kind-of-Vision',
        },
      ],
      study: {
        overview:
          'Vision transformers start by cutting an image into patches and learning an embedding for each. This project replaces that learned step with fixed wavelet transforms, and asks how much accuracy is left when data is limited.',
        metrics: [
          { value: '6.77M', label: 'parameter backbone' },
          { value: '74.44%', label: 'test top-1 with db4' },
        ],
        sections: [
          {
            heading: 'Question',
            body: 'Can Haar and Daubechies wavelet tokenisers stand in for learned patch embeddings in a data-constrained setting?',
          },
          {
            heading: 'Method',
            points: [
              'A vision transformer implemented from scratch.',
              'Wavelet decomposition in the tokenizer, split into LL, LH, HL and HH frequency components.',
              'Haar and Daubechies variants compared with raw pixels, and with ResNet-50, ConvNeXt-Tiny and DeiT-Small trained from scratch under the same protocol.',
              'Best validation checkpoint, evaluated once on the test set.',
            ],
          },
          {
            heading: 'Result',
            body: 'The best wavelet variant, db4, reached 74.44% test top-1 with 6.8M parameters, against 66.80% for DeiT-Small at 21.7M. ResNet-50 (23.7M) reached 82.34%.',
          },
        ],
        figures: [
          {
            src: './media/wavelet-curves.png',
            alt: 'Validation accuracy curves over 100 epochs',
            caption: 'ImageNet-100 validation accuracy over 100 epochs.',
          },
        ],
      },
    },
    {
      id: 'lncrna',
      title: 'lncRNA–disease association',
      year: 'Research',
      summary:
        'Predicting which long non-coding RNAs are linked to which diseases, with graph-based deep learning and ensembles.',
      detail:
        'Worked on PredILnc: repaired gene–disease data-pipeline issues, retrained the graph-based deep-learning and ensemble pipelines on GPU, added gene ranking, and fixed the Flask backend and its deployment.',
      tags: ['Graph deep learning', 'Ensembles', 'Flask', 'Computational biology'],
      links: [],
      study: {
        overview:
          'Long non-coding RNAs are linked to disease, but most links are unknown. PredILnc predicts which lncRNAs are associated with which diseases. I worked on making its pipeline correct and its predictions usable.',
        sections: [
          {
            heading: 'What I did',
            points: [
              'Repaired issues in the gene–disease data pipeline.',
              'Retrained the graph-based deep-learning and ensemble pipelines on GPU.',
              'Added gene ranking to the output.',
              'Fixed the Flask backend and its deployment.',
            ],
          },
        ],
      },
    },
  ],
  experience: [
    {
      id: 'gep',
      org: 'GEP Worldwide',
      role: 'Software Engineering Intern, Orchestrations',
      period: 'May 2026 – July 2026',
      points: [
        'Re-architected a monolithic multi-agent orchestration into a modular gateway, decoupling 10+ agents and backend functions so teams stopped colliding on merges.',
        'Traced multi-step agent workflows with Langfuse to find faulty variable updates, and made the gateway swappable so a new client can reuse the core.',
      ],
    },
    {
      id: 'kiwimesh',
      org: 'Kiwimesh Technologies',
      role: 'Intern',
      period: 'May 2025 – June 2025 · 2 months',
      points: [
        'Built the Delhi Metro voice assistant: Whisper speech recognition, station matching that holds up in noisy audio, and OpenTripPlanner routes read back as speech.',
        'Above 95% speech-to-text accuracy, with multi-line route queries about 40% faster.',
      ],
      link: { label: 'Read the case study', href: '#work/metro' },
    },
  ],
  education: [
    {
      id: 'iiit',
      school: 'IIIT Delhi',
      program: 'B.Tech in Computer Science and Biosciences',
      period: 'Aug 2023 – May 2027',
      detail: {
        courses: [
          { name: 'Quantitative Biology', grade: 'A+', tag: 'Top of the class' },
          { name: 'Multivariate Calculus', grade: 'A+', tag: 'Top of the class' },
          { name: 'Computing for Medicine', grade: 'A+', tag: 'Top of the class' },
        ],
        achievements: [
          { title: 'Dean’s Award for Best TA', detail: 'Probability and Statistics' },
        ],
        roles: [
          { title: 'Undergraduate Researcher', org: 'Under Dr. Tavpritesh Sethi', period: 'Jan 2027 – Ongoing' },
          { title: 'Placement Convenor', period: 'Apr 2026 – Dec 2026' },
          { title: 'Undergraduate Researcher', org: 'Under Dr. Angshul Majumdar', period: 'Jun 2026 – Dec 2026' },
          { title: 'Teaching Assistant', org: 'Probability and Statistics', period: 'Jan 2026 – May 2026' },
        ],
      },
    },
    { id: 'cbse12', school: 'CBSE', program: 'Class XII', note: 'Excellent grades in Mathematics: 95 in Class XII.' },
    { id: 'cbse10', school: 'CBSE', program: 'Class X', note: 'Excellent grades in Mathematics: 100 in Class X.' },
  ],
  skills: [
    { group: 'Languages', items: ['Python', 'C++', 'C', 'Java'] },
    {
      group: 'Machine learning',
      items: [
        'PyTorch',
        'NLP',
        'Transformers',
        'RAG',
        'Knowledge graphs',
        'Recommenders',
        'Multi-agent systems',
      ],
    },
    { group: 'Tools', items: ['Langfuse', 'vLLM', 'Git'] },
  ],
  beyond: [
    {
      id: 'watches',
      title: 'Watches',
      kicker: 'Wrist',
      detail:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      id: 'cars',
      title: 'Cars',
      kicker: 'Machines',
      detail:
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
    {
      id: 'fragrances',
      title: 'Fragrances',
      kicker: 'Notes',
      detail:
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    },
    {
      id: 'travel',
      title: 'Travel',
      kicker: 'Elsewhere',
      detail:
        'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    },
  ],
  practice: [
    {
      title: 'Problem solving',
      detail: '300+ algorithmic problems on LeetCode and GeeksforGeeks.',
    },
    { title: 'Mental math', detail: 'Zetamac average of 60+.' },
  ],
}
