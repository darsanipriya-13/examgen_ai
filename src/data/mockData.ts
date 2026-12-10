import {
  ActivityLogItem,
  BloomLevel,
  DifficultyLevel,
  ExamPaper,
  ExamPattern,
  FacultyMember,
  MarkValue,
  QuestionItem,
  QuestionType,
  Subject,
  UploadedDocument,
  UserProfile,
  UserRole,
} from '../types/examgen';

export const LOGIN_HERO_IMAGE =
  '/src/assets/images/academic_login_architecture_1796923575697.jpg';

export const ROLE_USERS: Record<UserRole, UserProfile> = {
  Faculty: {
    id: 'usr-faculty-1',
    name: 'Dr. Ananya Rao',
    role: 'Faculty',
    email: 'ananya.rao@cse.inst.edu',
    department: 'Computer Science & Engineering',
    designation: 'Associate Professor',
    avatarUrl: '/src/assets/images/avatar_faculty_ananya_1796923573449.jpg',
  },
  HOD: {
    id: 'usr-hod-1',
    name: 'Prof. Vikram Menon',
    role: 'HOD',
    email: 'hod.cse@cse.inst.edu',
    department: 'Computer Science & Engineering',
    designation: 'Professor & Head of Department',
    avatarUrl: '/src/assets/images/avatar_hod_vikram_1796923575165.jpg',
  },
  Admin: {
    id: 'usr-admin-1',
    name: 'Rajesh Kulkarni',
    role: 'Admin',
    email: 'exam.controller@inst.edu',
    department: 'Controller of Examinations',
    designation: 'Chief Academic Administrator',
    avatarUrl: '/src/assets/images/avatar_admin_rajesh_1796923575762.jpg',
  },
};

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: 'sub-cns',
    code: 'CS601',
    name: 'Cryptography & Network Security',
    shortName: 'CNS',
    semester: 6,
    credits: 4,
    department: 'CSE',
    coordinator: 'Dr. Ananya Rao',
    syllabusStatus: 'Analyzed',
    units: [
      {
        id: 'cns-u1',
        number: 1,
        title: 'Symmetric Ciphers & Number Theory',
        weightagePercent: 20,
        topics: [
          {
            id: 'cns-u1-t1',
            title: 'Classical Encryption & Block Cipher Principles',
            subtopics: ['Caesar & Playfair Ciphers', 'Feistel Cipher Structure', 'DES S-Box Design'],
            hours: 4,
            courseOutcome: 'CO1',
          },
          {
            id: 'cns-u1-t2',
            title: 'Advanced Encryption Standard (AES)',
            subtopics: ['SubBytes & ShiftRows', 'MixColumns in GF(2^8)', 'AES Key Expansion'],
            hours: 5,
            courseOutcome: 'CO1',
          },
          {
            id: 'cns-u1-t3',
            title: 'Finite Fields & Modular Arithmetic',
            subtopics: ['Euclidean Algorithm', 'Fermat & Euler Theorems', 'Chinese Remainder Theorem'],
            hours: 4,
            courseOutcome: 'CO1',
          },
        ],
      },
      {
        id: 'cns-u2',
        number: 2,
        title: 'Public Key Cryptography & Key Management',
        weightagePercent: 22,
        topics: [
          {
            id: 'cns-u2-t1',
            title: 'RSA Cryptosystem',
            subtopics: ['Prime Generation', 'Key Pair Derivation', 'Timing & Factorization Attacks'],
            hours: 4,
            courseOutcome: 'CO2',
          },
          {
            id: 'cns-u2-t2',
            title: 'Diffie-Hellman & Elliptic Curve Cryptography',
            subtopics: ['Discrete Logarithm Problem', 'Man-in-the-Middle Mitigations', 'ECDH Point Addition'],
            hours: 5,
            courseOutcome: 'CO2',
          },
        ],
      },
      {
        id: 'cns-u3',
        number: 3,
        title: 'Cryptographic Hash Functions & Digital Signatures',
        weightagePercent: 20,
        topics: [
          {
            id: 'cns-u3-t1',
            title: 'SHA-256 & Message Authentication Codes',
            subtopics: ['Merkle-Damgard Construction', 'HMAC Security Proof', 'Collision Resistance'],
            hours: 4,
            courseOutcome: 'CO3',
          },
          {
            id: 'cns-u3-t2',
            title: 'Digital Signature Algorithms',
            subtopics: ['ElGamal Signatures', 'DSA & ECDSA', 'X.509 Public Key Certificates'],
            hours: 4,
            courseOutcome: 'CO3',
          },
        ],
      },
      {
        id: 'cns-u4',
        number: 4,
        title: 'Network Authentication & Transport Security',
        weightagePercent: 20,
        topics: [
          {
            id: 'cns-u4-t1',
            title: 'Kerberos v5 & Federated Identity',
            subtopics: ['Ticket Granting Server Flow', 'Realm Trust Models', 'OAuth 2.0 Tokens'],
            hours: 4,
            courseOutcome: 'CO4',
          },
          {
            id: 'cns-u4-t2',
            title: 'TLS 1.3 & IPsec Architecture',
            subtopics: ['0-RTT Handshake', 'AH vs ESP Headers', 'IKEv2 Security Associations'],
            hours: 5,
            courseOutcome: 'CO4',
          },
        ],
      },
      {
        id: 'cns-u5',
        number: 5,
        title: 'System Security, Firewalls & Intrusion Detection',
        weightagePercent: 18,
        topics: [
          {
            id: 'cns-u5-t1',
            title: 'Firewalls & Packet Filtering',
            subtopics: ['Stateful Inspection', 'DMZ Topologies', 'Application Proxy Gateways'],
            hours: 4,
            courseOutcome: 'CO5',
          },
          {
            id: 'cns-u5-t2',
            title: 'Intrusion Detection Systems',
            subtopics: ['Signature vs Anomaly IDS', 'Honeypot Deployment', 'DDoS Mitigation'],
            hours: 4,
            courseOutcome: 'CO5',
          },
        ],
      },
    ],
  },
  {
    id: 'sub-dbms',
    code: 'CS402',
    name: 'Database Management Systems',
    shortName: 'DBMS',
    semester: 4,
    credits: 4,
    department: 'CSE',
    coordinator: 'Dr. Siddharth Nair',
    syllabusStatus: 'Analyzed',
    units: [
      {
        id: 'dbms-u1',
        number: 1,
        title: 'ER Modeling & Relational Data Model',
        weightagePercent: 18,
        topics: [
          {
            id: 'dbms-u1-t1',
            title: 'Enhanced Entity-Relationship Diagrams',
            subtopics: ['Weak Entity Sets', 'Specialization & Generalization', 'Cardinality Constraints'],
            hours: 4,
            courseOutcome: 'CO1',
          },
          {
            id: 'dbms-u1-t2',
            title: 'Relational Algebra & Tuple Calculus',
            subtopics: ['Selection, Projection, Joins', 'Division Operator', 'Relational Completeness'],
            hours: 4,
            courseOutcome: 'CO1',
          },
        ],
      },
      {
        id: 'dbms-u2',
        number: 2,
        title: 'SQL & Relational Schema Normalization',
        weightagePercent: 24,
        topics: [
          {
            id: 'dbms-u2-t1',
            title: 'Advanced SQL Queries & Triggers',
            subtopics: ['Correlated Subqueries', 'Window Functions', 'Views & Assertions'],
            hours: 5,
            courseOutcome: 'CO2',
          },
          {
            id: 'dbms-u2-t2',
            title: 'Functional Dependencies & Normal Forms',
            subtopics: ['Armstrong Axioms', '1NF, 2NF, 3NF, BCNF', 'Lossless Join & Dependency Preservation'],
            hours: 5,
            courseOutcome: 'CO2',
          },
        ],
      },
      {
        id: 'dbms-u3',
        number: 3,
        title: 'Transaction Processing & Serializability',
        weightagePercent: 20,
        topics: [
          {
            id: 'dbms-u3-t1',
            title: 'ACID Properties & Schedule Equivalence',
            subtopics: ['Conflict Serializability', 'Precedence Graph Test', 'View Serializability'],
            hours: 4,
            courseOutcome: 'CO3',
          },
          {
            id: 'dbms-u3-t2',
            title: 'Recoverable & Cascadeless Schedules',
            subtopics: ['Dirty Reads & Lost Updates', 'Strict Schedules', 'Isolation Levels'],
            hours: 4,
            courseOutcome: 'CO3',
          },
        ],
      },
      {
        id: 'dbms-u4',
        number: 4,
        title: 'Concurrency Control & Crash Recovery',
        weightagePercent: 20,
        topics: [
          {
            id: 'dbms-u4-t1',
            title: 'Lock-Based & Timestamp Protocols',
            subtopics: ['Strict Two-Phase Locking (2PL)', 'Deadlock Prevention Wait-Die', 'Thomas Write Rule'],
            hours: 5,
            courseOutcome: 'CO4',
          },
          {
            id: 'dbms-u4-t2',
            title: 'ARIES Write-Ahead Logging',
            subtopics: ['Steal/No-Force Policy', 'Analysis, Redo, Undo Phases', 'Fuzzy Checkpoints'],
            hours: 4,
            courseOutcome: 'CO4',
          },
        ],
      },
      {
        id: 'dbms-u5',
        number: 5,
        title: 'Indexing, Query Optimization & NoSQL',
        weightagePercent: 18,
        topics: [
          {
            id: 'dbms-u5-t1',
            title: 'B+ Trees & Dynamic Hashing',
            subtopics: ['B+ Tree Insertion & Split', 'Extendible Hashing', 'Cost-Based Join Ordering'],
            hours: 5,
            courseOutcome: 'CO5',
          },
          {
            id: 'dbms-u5-t2',
            title: 'Distributed Databases & CAP Theorem',
            subtopics: ['Sharding & Replication', 'Document vs Columnar Stores', 'Eventual Consistency'],
            hours: 3,
            courseOutcome: 'CO5',
          },
        ],
      },
    ],
  },
  {
    id: 'sub-dsa',
    code: 'CS301',
    name: 'Data Structures & Algorithms',
    shortName: 'DSA',
    semester: 3,
    credits: 4,
    department: 'CSE',
    coordinator: 'Dr. Ananya Rao',
    syllabusStatus: 'Analyzed',
    units: [
      {
        id: 'dsa-u1',
        number: 1,
        title: 'Asymptotic Complexity & Linear Structures',
        weightagePercent: 18,
        topics: [
          {
            id: 'dsa-u1-t1',
            title: 'Recurrence Relations & Master Theorem',
            subtopics: ['Big-O, Omega, Theta Bounds', 'Amortized Potential Method', 'Recursion Tree Analysis'],
            hours: 4,
            courseOutcome: 'CO1',
          },
          {
            id: 'dsa-u1-t2',
            title: 'Stacks, Queues & Linked Representations',
            subtopics: ['Infix to Postfix Conversion', 'Circular Buffers', 'Skip Lists'],
            hours: 4,
            courseOutcome: 'CO1',
          },
        ],
      },
      {
        id: 'dsa-u2',
        number: 2,
        title: 'Balanced Search Trees & Heaps',
        weightagePercent: 22,
        topics: [
          {
            id: 'dsa-u2-t1',
            title: 'AVL & Red-Black Trees',
            subtopics: ['LL, RR, LR, RL Rotations', 'RB Tree Insertion Fixup', 'Height Proof'],
            hours: 5,
            courseOutcome: 'CO2',
          },
          {
            id: 'dsa-u2-t2',
            title: 'Binary Heaps & Priority Queues',
            subtopics: ['Build-Heap O(n) Proof', 'HeapSort In-Place', 'Fibonacci Heap Operations'],
            hours: 4,
            courseOutcome: 'CO2',
          },
        ],
      },
      {
        id: 'dsa-u3',
        number: 3,
        title: 'Graph Algorithms & Network Flows',
        weightagePercent: 22,
        topics: [
          {
            id: 'dsa-u3-t1',
            title: 'Traversals, Topological Sort & SCC',
            subtopics: ['BFS/DFS Edge Classification', 'Kosaraju Strongly Connected Components', 'Tarjan Bridges'],
            hours: 4,
            courseOutcome: 'CO3',
          },
          {
            id: 'dsa-u3-t2',
            title: 'Shortest Paths & Minimum Spanning Trees',
            subtopics: ['Dijkstra vs Bellman-Ford', 'Floyd-Warshall All-Pairs', 'Kruskal Disjoint Set Union'],
            hours: 5,
            courseOutcome: 'CO3',
          },
        ],
      },
      {
        id: 'dsa-u4',
        number: 4,
        title: 'Greedy Strategy & Dynamic Programming',
        weightagePercent: 22,
        topics: [
          {
            id: 'dsa-u4-t1',
            title: 'Optimal Substructure & Memoization',
            subtopics: ['0/1 Knapsack Table', 'Matrix Chain Multiplication', 'Longest Common Subsequence'],
            hours: 5,
            courseOutcome: 'CO4',
          },
          {
            id: 'dsa-u4-t2',
            title: 'Greedy Choice Property',
            subtopics: ['Huffman Prefix Coding', 'Activity Selection', 'Fractional Knapsack'],
            hours: 4,
            courseOutcome: 'CO4',
          },
        ],
      },
      {
        id: 'dsa-u5',
        number: 5,
        title: 'String Matching & NP-Completeness',
        weightagePercent: 16,
        topics: [
          {
            id: 'dsa-u5-t1',
            title: 'KMP & Rabin-Karp Pattern Matching',
            subtopics: ['Prefix Failure Function', 'Rolling Hash Modulo', 'Trie & Suffix Arrays'],
            hours: 4,
            courseOutcome: 'CO5',
          },
          {
            id: 'dsa-u5-t2',
            title: 'P, NP, NP-Hard & Reductions',
            subtopics: ['Polynomial-Time Verification', '3-SAT to Clique Reduction', 'Approximation Vertex Cover'],
            hours: 4,
            courseOutcome: 'CO5',
          },
        ],
      },
    ],
  },
  {
    id: 'sub-cn',
    code: 'CS503',
    name: 'Computer Networks',
    shortName: 'CN',
    semester: 5,
    credits: 4,
    department: 'CSE',
    coordinator: 'Prof. Karthik Subramanian',
    syllabusStatus: 'Pending Analysis',
    units: [
      {
        id: 'cn-u1',
        number: 1,
        title: 'Reference Models & Physical Layer',
        weightagePercent: 18,
        topics: [
          {
            id: 'cn-u1-t1',
            title: 'OSI vs TCP/IP Protocol Suite',
            subtopics: ['Encapsulation & PDU Headers', 'Circuit vs Packet Switching', 'Delay & Throughput Math'],
            hours: 4,
            courseOutcome: 'CO1',
          },
          {
            id: 'cn-u1-t2',
            title: 'Transmission Media & Encoding',
            subtopics: ['Manchester & NRZ-I', 'Nyquist & Shannon Capacity', 'Multiplexing FDM/TDM'],
            hours: 4,
            courseOutcome: 'CO1',
          },
        ],
      },
      {
        id: 'cn-u2',
        number: 2,
        title: 'Data Link Layer & Medium Access Control',
        weightagePercent: 20,
        topics: [
          {
            id: 'cn-u2-t1',
            title: 'Error Detection & Sliding Window ARQ',
            subtopics: ['CRC Polynomial Division', 'Go-Back-N Efficiency', 'Selective Repeat Buffers'],
            hours: 5,
            courseOutcome: 'CO2',
          },
          {
            id: 'cn-u2-t2',
            title: 'MAC Protocols & Switched Ethernet',
            subtopics: ['Slotted ALOHA Throughput', 'CSMA/CD Minimum Frame Size', 'Spanning Tree Protocol (STP)'],
            hours: 4,
            courseOutcome: 'CO2',
          },
        ],
      },
      {
        id: 'cn-u3',
        number: 3,
        title: 'Network Layer & Routing Protocols',
        weightagePercent: 24,
        topics: [
          {
            id: 'cn-u3-t1',
            title: 'IPv4 Addressing, CIDR & NAT',
            subtopics: ['VLSM Subnet Design', 'Longest Prefix Matching', 'IPv6 Header Simplification'],
            hours: 5,
            courseOutcome: 'CO3',
          },
          {
            id: 'cn-u3-t2',
            title: 'Intra-Domain & Inter-Domain Routing',
            subtopics: ['Distance Vector Count-to-Infinity', 'OSPF Link State Flooding', 'BGP Path Vector Policy'],
            hours: 5,
            courseOutcome: 'CO3',
          },
        ],
      },
      {
        id: 'cn-u4',
        number: 4,
        title: 'Transport Layer & Congestion Control',
        weightagePercent: 22,
        topics: [
          {
            id: 'cn-u4-t1',
            title: 'TCP Connection Management & Flow Control',
            subtopics: ['3-Way Handshake & SYN Flood', 'RTT Estimation EWMA', 'Sliding Receive Window'],
            hours: 4,
            courseOutcome: 'CO4',
          },
          {
            id: 'cn-u4-t2',
            title: 'TCP Congestion Control Algorithms',
            subtopics: ['AIMD Sawtooth', 'Slow Start & Fast Recovery', 'CUBIC vs BBR'],
            hours: 5,
            courseOutcome: 'CO4',
          },
        ],
      },
      {
        id: 'cn-u5',
        number: 5,
        title: 'Application Layer Protocols',
        weightagePercent: 16,
        topics: [
          {
            id: 'cn-u5-t1',
            title: 'DNS, HTTP/2, QUIC & SMTP',
            subtopics: ['Iterative vs Recursive DNS', 'Persistent HTTP Multiplexing', 'SMTP & IMAP Architecture'],
            hours: 4,
            courseOutcome: 'CO5',
          },
        ],
      },
    ],
  },
];

export const INITIAL_QUESTIONS: QuestionItem[] = [
  // CNS Questions
  {
    id: 'Q-CNS-101',
    subjectId: 'sub-cns',
    unitId: 'cns-u1',
    unitNumber: 1,
    topicName: 'Classical Encryption & Block Cipher Principles',
    marks: 2,
    difficulty: 'Easy',
    bloomLevel: 'Remember',
    questionType: 'Theory',
    prompt: 'Define the avalanche effect in symmetric block ciphers and state why it is essential for DES security.',
    answerKey:
      'The avalanche effect is a desirable cryptographic property where changing a single bit in the plaintext or key causes approximately half (50%) of the ciphertext bits to flip. It prevents statistical cryptanalysis by hiding input-output correlations.',
    rubric: [
      { step: 'Exact definition of avalanche effect (~50% bit flip on 1-bit change)', marks: 1 },
      { step: 'Security rationale (resists differential & statistical cryptanalysis)', marks: 1 },
    ],
    status: 'Approved',
    diversityScore: 91,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-18',
    usageCount: 3,
    courseOutcome: 'CO1',
  },
  {
    id: 'Q-CNS-102',
    subjectId: 'sub-cns',
    unitId: 'cns-u2',
    unitNumber: 2,
    topicName: 'RSA Cryptosystem',
    marks: 10,
    difficulty: 'Medium',
    bloomLevel: 'Apply',
    questionType: 'Numerical',
    prompt:
      'In an RSA cryptosystem, a user selects primes p = 11 and q = 17, and public exponent e = 7. Compute the modulus n, Euler totient phi(n), and private key d using the Extended Euclidean Algorithm. Encrypt the message M = 15 and verify decryption.',
    answerKey:
      '1. n = p * q = 11 * 17 = 187.\n2. phi(n) = (p-1)(q-1) = 10 * 16 = 160.\n3. Find d such that 7d ≡ 1 (mod 160). Using Extended Euclidean: 160 = 22*7 + 6; 7 = 1*6 + 1 => 1 = 7 - (160 - 22*7) = 23*7 - 160. Hence d = 23.\n4. Encryption: C = 15^7 mod 187. 15^2 = 225 ≡ 38; 38^2 = 1444 ≡ 135; 15^4 * 15^2 * 15 = 135 * 38 * 15 mod 187 = 5130 mod 187 * 15 = 81 * 15 = 1215 ≡ 93 (mod 187). So C = 93.\n5. Decryption: M = 93^23 mod 187 = 15 (verified via square-and-multiply).',
    rubric: [
      { step: 'Computing n = 187 and phi(n) = 160', marks: 2 },
      { step: 'Extended Euclidean steps to derive d = 23', marks: 3 },
      { step: 'Modular exponentiation for ciphertext C = 93', marks: 3 },
      { step: 'Decryption verification M = 15', marks: 2 },
    ],
    status: 'Approved',
    diversityScore: 95,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-21',
    usageCount: 2,
    courseOutcome: 'CO2',
  },
  {
    id: 'Q-CNS-103',
    subjectId: 'sub-cns',
    unitId: 'cns-u1',
    unitNumber: 1,
    topicName: 'Advanced Encryption Standard (AES)',
    marks: 16,
    difficulty: 'Hard',
    bloomLevel: 'Analyze',
    questionType: 'Theory',
    prompt:
      'Analyze the four round transformations of AES-128 (SubBytes, ShiftRows, MixColumns, AddRoundKey). Explain how each layer contributes to Shannon’s principles of confusion and diffusion, and trace how MixColumns operates over GF(2^8) with irreducible polynomial x^8 + x^4 + x^3 + x + 1.',
    answerKey:
      'AES-128 runs 10 rounds over a 4x4 byte State matrix.\n- SubBytes (Confusion): Non-linear byte substitution using multiplicative inverse in GF(2^8) followed by affine transform; eliminates algebraic linearity.\n- ShiftRows (Diffusion): Cyclic left shift of rows 1, 2, 3 by 1, 2, 3 bytes; ensures columns interact across rounds.\n- MixColumns (Diffusion): Matrix multiplication over GF(2^8) using fixed polynomial a(x) = {03}x^3 + {01}x^2 + {01}x + {02}, providing MDS branch number 5.\n- AddRoundKey (Key Mixing): Bitwise XOR of State with 128-bit round subkey.\nNote: Final round (Round 10) omits MixColumns so encryption and inverse decryption remain symmetric in complexity.',
    rubric: [
      { step: 'State matrix layout & AES-128 10-round structure', marks: 3 },
      { step: 'SubBytes S-Box construction & confusion role', marks: 4 },
      { step: 'ShiftRows & MixColumns GF(2^8) arithmetic analysis', marks: 6 },
      { step: 'AddRoundKey & why Round 10 omits MixColumns', marks: 3 },
    ],
    status: 'Approved',
    diversityScore: 88,
    createdBy: 'Prof. Vikram Menon',
    createdAt: '2026-11-24',
    usageCount: 4,
    courseOutcome: 'CO1',
  },
  {
    id: 'Q-CNS-104',
    subjectId: 'sub-cns',
    unitId: 'cns-u4',
    unitNumber: 4,
    topicName: 'TLS 1.3 & IPsec Architecture',
    marks: 8,
    difficulty: 'Medium',
    bloomLevel: 'Evaluate',
    questionType: 'Scenario-based',
    prompt:
      'An enterprise banking gateway currently terminates TLS 1.2 RSA key-exchange sessions and experiences high latency on mobile clients. Evaluate the security and latency trade-offs of migrating to TLS 1.3 with ECDHE and 0-RTT resumption, highlighting replay attack risks.',
    answerKey:
      'TLS 1.2 RSA key exchange lacks Forward Secrecy (compromise of server private key decrypts past traffic) and requires 2 RTTs.\nMigrating to TLS 1.3:\n1. Mandatory Forward Secrecy via ephemeral ECDHE.\n2. Handshake reduced to 1-RTT by combining key share in ClientHello.\n3. Deprecated weak primitives (RC4, SHA-1, static RSA, CBC).\n4. 0-RTT Resumption Trade-off: Eliminates handshake delay for returning clients via PSK, but early data is NOT replay-protected. Banking endpoints must restrict 0-RTT strictly to idempotent GET requests and reject state-changing fund transfers.',
    rubric: [
      { step: 'Weaknesses of TLS 1.2 static RSA (lack of PFS, 2-RTT)', marks: 2 },
      { step: 'TLS 1.3 ECDHE & 1-RTT handshake evaluation', marks: 3 },
      { step: '0-RTT replay attack risk & banking mitigation policy', marks: 3 },
    ],
    status: 'Approved',
    diversityScore: 93,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-29',
    usageCount: 1,
    courseOutcome: 'CO4',
  },
  {
    id: 'Q-CNS-105',
    subjectId: 'sub-cns',
    unitId: 'cns-u5',
    unitNumber: 5,
    topicName: 'Firewalls & Packet Filtering',
    marks: 16,
    difficulty: 'Hard',
    bloomLevel: 'Create',
    questionType: 'Scenario-based',
    prompt:
      'Design a dual-firewall Demilitarized Zone (DMZ) security architecture for a university examination portal hosting a public web tier, an internal PostgreSQL grade database, and an outbound SMTP relay. Specify stateful packet-filtering rules, NAT policies, and anomaly-IDS sensor placement.',
    answerKey:
      'Architecture uses an External Screened Subnet Firewall + Internal Core Firewall.\n1. External Firewall Rules: Allow TCP 443 from Any -> DMZ Web Reverse Proxy; Allow TCP 25/587 from DMZ Mail Relay -> Any; Default Deny All.\n2. Internal Firewall Rules: Allow TCP 5432 ONLY from DMZ App Proxy IP -> Internal DB VLAN; Block direct Internet -> Internal LAN; Allow Admin SSH (TCP 22) strictly from VPN Bastion subnet.\n3. NAT: Static DNAT for Web Tier public IP; SNAT for internal outbound updates.\n4. IDS Sensors: Network TAP on DMZ switch span port and Internal DB segment to detect SQLi payloads and lateral movement.',
    rubric: [
      { step: 'Dual-firewall DMZ topology diagram/description', marks: 4 },
      { step: 'Explicit external & internal stateful firewall ACL table', marks: 6 },
      { step: 'NAT & least-privilege database isolation', marks: 3 },
      { step: 'IDS/IPS placement & lateral-movement detection', marks: 3 },
    ],
    status: 'Pending Review',
    diversityScore: 96,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-12-03',
    usageCount: 0,
    courseOutcome: 'CO5',
  },
  {
    id: 'Q-CNS-106',
    subjectId: 'sub-cns',
    unitId: 'cns-u3',
    unitNumber: 3,
    topicName: 'SHA-256 & Message Authentication Codes',
    marks: 1,
    difficulty: 'Easy',
    bloomLevel: 'Remember',
    questionType: 'Theory',
    prompt: 'What is the digest output length (in bits) of SHA-256, and what is its birthday-attack collision bound?',
    answerKey: 'SHA-256 produces a 256-bit message digest; by the birthday paradox, its collision resistance bound is 2^128 hash evaluations.',
    rubric: [
      { step: '256-bit digest length and 2^128 collision complexity', marks: 1 },
    ],
    status: 'Approved',
    diversityScore: 84,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-12-01',
    usageCount: 5,
    courseOutcome: 'CO3',
  },
  {
    id: 'Q-CNS-107',
    subjectId: 'sub-cns',
    unitId: 'cns-u3',
    unitNumber: 3,
    topicName: 'Digital Signature Algorithms',
    marks: 8,
    difficulty: 'Medium',
    bloomLevel: 'Understand',
    questionType: 'Theory',
    prompt: 'Explain how HMAC guarantees both message integrity and origin authentication without suffering from length-extension attacks.',
    answerKey:
      'HMAC computes H((K+ ⊕ opad) || H((K+ ⊕ ipad) || M)). Because the secret key K is nested inside two hash passes (inner and outer padded keys), an attacker who knows H(K+ ⊕ ipad || M) cannot append extra blocks M2 to forge a valid tag without knowing the outer key K+ ⊕ opad.',
    rubric: [
      { step: 'HMAC double-nested formula with ipad & opad', marks: 3 },
      { step: 'Integrity & key-based origin authentication mechanism', marks: 2 },
      { step: 'Why Merkle-Damgard length extension fails against outer hash', marks: 3 },
    ],
    status: 'Approved',
    diversityScore: 90,
    createdBy: 'Prof. Vikram Menon',
    createdAt: '2026-12-02',
    usageCount: 2,
    courseOutcome: 'CO3',
  },
  {
    id: 'Q-CNS-108',
    subjectId: 'sub-cns',
    unitId: 'cns-u2',
    unitNumber: 2,
    topicName: 'Diffie-Hellman & Elliptic Curve Cryptography',
    marks: 2,
    difficulty: 'Medium',
    bloomLevel: 'Understand',
    questionType: 'Theory',
    prompt: 'Why is unauthenticated Diffie-Hellman key exchange vulnerable to a Man-in-the-Middle attack?',
    answerKey:
      'Classic Diffie-Hellman exchanges public exponents g^a mod p and g^b mod p without cryptographic identity verification. An active interceptor Mallory can establish separate shared keys with Alice and Bob, decrypting and relaying all messages.',
    rubric: [
      { step: 'Lack of identity/endpoint authentication on public shares', marks: 1 },
      { step: 'Dual-session interception mechanism by active attacker', marks: 1 },
    ],
    status: 'Approved',
    diversityScore: 89,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-12-04',
    usageCount: 3,
    courseOutcome: 'CO2',
  },

  // DBMS Questions
  {
    id: 'Q-DBMS-201',
    subjectId: 'sub-dbms',
    unitId: 'dbms-u2',
    unitNumber: 2,
    topicName: 'Functional Dependencies & Normal Forms',
    marks: 10,
    difficulty: 'Medium',
    bloomLevel: 'Apply',
    questionType: 'Numerical',
    prompt:
      'Given relation R(A, B, C, D, E) with functional dependencies F = {AB -> C, C -> D, D -> B, D -> E}. Find all candidate keys of R, determine its highest normal form, and decompose R into BCNF while checking dependency preservation.',
    answerKey:
      '1. Closure checks: (AB)+ = {A,B,C,D,E} => AB is a key. Since C->D->B, (AC)+ = {A,C,D,B,E} => AC is a key. (AD)+ = {A,D,B,E,C} => AD is a key. Candidate keys: {AB, AC, AD}.\n2. Normal Form: Prime attributes = {A, B, C, D}; Non-prime = {E}. D -> E violates 2NF/3NF? No, D is part of key AD, so D -> E is a partial dependency on AD! Actually AD is a single-attribute? No, AD has 2 attributes, so D -> E is a partial dependency => R is in 1NF.\n3. BCNF Decomposition: D -> B, D -> E (D is not superkey). Decompose R1(D, B, E) [keys: D, all FDs D->B, D->E satisfied] and R2(A, C, D). Check C -> D in R2: C is not superkey of R2! Decompose R2 into R2a(C, D) and R2b(A, C). Final BCNF tables: R1(D,B,E), R2a(C,D), R2b(A,C). Dependency AB -> C is NOT preserved across these tables.',
    rubric: [
      { step: 'Finding all three candidate keys {AB, AC, AD}', marks: 3 },
      { step: 'Identifying partial dependency D -> E (1NF)', marks: 2 },
      { step: 'Step-by-step lossless BCNF decomposition', marks: 3 },
      { step: 'Dependency preservation verification for AB -> C', marks: 2 },
    ],
    status: 'Approved',
    diversityScore: 94,
    createdBy: 'Dr. Siddharth Nair',
    createdAt: '2026-11-19',
    usageCount: 4,
    courseOutcome: 'CO2',
  },
  {
    id: 'Q-DBMS-202',
    subjectId: 'sub-dbms',
    unitId: 'dbms-u3',
    unitNumber: 3,
    topicName: 'ACID Properties & Schedule Equivalence',
    marks: 8,
    difficulty: 'Medium',
    bloomLevel: 'Analyze',
    questionType: 'Numerical',
    prompt:
      'Check whether the schedule S: R1(X); R2(Z); R1(Z); R3(X); R3(Y); W1(X); W3(Y); R2(Y); W2(Z); W2(Y) is conflict-serializable using a precedence graph. If serializable, give an equivalent serial schedule.',
    answerKey:
      'Construct directed precedence graph with nodes T1, T2, T3:\n- R3(X) before W1(X) => edge T3 -> T1.\n- R2(Z) before W2(Z) (same txn).\n- R3(Y) before W2(Y) and W3(Y) before R2(Y) => edge T3 -> T2.\n- W3(Y) before W2(Y) => T3 -> T2.\n- No edges from T1 or T2 back to T3, and no edge between T1 and T2.\nGraph is acyclic! Topological orders: T3 -> T1 -> T2 or T3 -> T2 -> T1. Hence S is conflict-serializable.',
    rubric: [
      { step: 'Identifying all conflicting R-W / W-R / W-W pairs', marks: 3 },
      { step: 'Constructing correct precedence graph edges', marks: 3 },
      { step: 'Acyclicity check & valid serial order (T3, T1, T2)', marks: 2 },
    ],
    status: 'Approved',
    diversityScore: 92,
    createdBy: 'Dr. Siddharth Nair',
    createdAt: '2026-11-26',
    usageCount: 2,
    courseOutcome: 'CO3',
  },
  {
    id: 'Q-DBMS-203',
    subjectId: 'sub-dbms',
    unitId: 'dbms-u4',
    unitNumber: 4,
    topicName: 'ARIES Write-Ahead Logging',
    marks: 16,
    difficulty: 'Hard',
    bloomLevel: 'Evaluate',
    questionType: 'Theory',
    prompt:
      'Explain the three phases of the ARIES crash recovery algorithm (Analysis, Redo, Undo) and evaluate why ARIES uses a Steal/No-Force buffer management policy alongside Compensation Log Records (CLRs).',
    answerKey:
      '1. Steal/No-Force Policy: Steal lets dirty pages flush before commit (minimizing RAM pressure); No-Force avoids synchronous disk writes at commit (maximizing throughput). Both require Undo and Redo logging.\n2. Analysis Phase: Scans forward from last checkpoint to rebuild Dirty Page Table (DPT) and active Transaction Table (TT) at crash time.\n3. Redo Phase: Repeats history starting from minimum recLSN in DPT, reapplying logged updates (even for aborted transactions) to restore exact crash-time state.\n4. Undo Phase: Scans backward using PrevLSN for loser transactions, writing Compensation Log Records (CLRs) with UndoNextLSN so recovery itself is idempotent if a second crash occurs mid-recovery.',
    rubric: [
      { step: 'Steal/No-Force buffer rationale & LSN structure', marks: 4 },
      { step: 'Analysis phase DPT & Transaction Table reconstruction', marks: 4 },
      { step: 'Redo phase ("repeating history" from min recLSN)', marks: 4 },
      { step: 'Undo phase & idempotency via CLRs', marks: 4 },
    ],
    status: 'Approved',
    diversityScore: 87,
    createdBy: 'Dr. Siddharth Nair',
    createdAt: '2026-12-01',
    usageCount: 1,
    courseOutcome: 'CO4',
  },
  {
    id: 'Q-DBMS-204',
    subjectId: 'sub-dbms',
    unitId: 'dbms-u5',
    unitNumber: 5,
    topicName: 'B+ Trees & Dynamic Hashing',
    marks: 2,
    difficulty: 'Easy',
    bloomLevel: 'Understand',
    questionType: 'Theory',
    prompt: 'Why are B+ Trees preferred over standard B-Trees for relational database range-scan indexes?',
    answerKey:
      'In a B+ Tree, all data pointers reside only at leaf nodes, allowing internal nodes to store more keys (higher fan-out and shallower height). Additionally, leaf nodes are linked sequentially, enabling fast O(log n + k) range scans without tree backtracking.',
    rubric: [
      { step: 'Higher fan-out / shallower tree due to keys-only internal nodes', marks: 1 },
      { step: 'Linked leaf nodes enabling sequential range scans', marks: 1 },
    ],
    status: 'Approved',
    diversityScore: 86,
    createdBy: 'Dr. Siddharth Nair',
    createdAt: '2026-12-02',
    usageCount: 4,
    courseOutcome: 'CO5',
  },
  {
    id: 'Q-DBMS-205',
    subjectId: 'sub-dbms',
    unitId: 'dbms-u1',
    unitNumber: 1,
    topicName: 'Enhanced Entity-Relationship Diagrams',
    marks: 8,
    difficulty: 'Medium',
    bloomLevel: 'Create',
    questionType: 'Scenario-based',
    prompt:
      'Design a normalized relational schema (tables, primary keys, foreign keys, and constraints) for an Online University Examination System supporting Courses, Question Banks, Faculty Authors, Exam Papers, and Multi-section Marks Allocation.',
    answerKey:
      'Tables:\n1. Faculty(faculty_id PK, name, email UNIQUE, dept_code)\n2. Course(course_id PK, code UNIQUE, title, semester, coordinator_id FK->Faculty)\n3. Question(q_id PK, course_id FK->Course, unit_no, bloom_level, marks CHECK(marks IN (1,2,8,10,16)), prompt_text, answer_key, author_id FK->Faculty)\n4. ExamPaper(paper_id PK, course_id FK->Course, exam_date, total_marks)\n5. PaperAllocation(paper_id FK, q_id FK, section_no, q_order, PRIMARY KEY(paper_id, q_id)).',
    rubric: [
      { step: 'Core entities & primary key selection', marks: 3 },
      { step: 'Foreign key & many-to-many junction table (PaperAllocation)', marks: 3 },
      { step: 'Domain & integrity CHECK constraints', marks: 2 },
    ],
    status: 'Pending Review',
    diversityScore: 95,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-12-05',
    usageCount: 0,
    courseOutcome: 'CO1',
  },
  {
    id: 'Q-DBMS-206',
    subjectId: 'sub-dbms',
    unitId: 'dbms-u2',
    unitNumber: 2,
    topicName: 'Advanced SQL Queries & Triggers',
    marks: 1,
    difficulty: 'Easy',
    bloomLevel: 'Remember',
    questionType: 'Theory',
    prompt: 'Distinguish between the WHERE and HAVING clauses in SQL SELECT statements.',
    answerKey: 'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups produced by GROUP BY.',
    rubric: [{ step: 'Row-level pre-filter vs group-level post-filter distinction', marks: 1 }],
    status: 'Approved',
    diversityScore: 82,
    createdBy: 'Dr. Siddharth Nair',
    createdAt: '2026-11-15',
    usageCount: 6,
    courseOutcome: 'CO2',
  },

  // DSA Questions
  {
    id: 'Q-DSA-301',
    subjectId: 'sub-dsa',
    unitId: 'dsa-u2',
    unitNumber: 2,
    topicName: 'AVL & Red-Black Trees',
    marks: 10,
    difficulty: 'Medium',
    bloomLevel: 'Apply',
    questionType: 'Numerical',
    prompt:
      'Construct an AVL tree by inserting the keys 45, 22, 68, 12, 34, 29, 31 in order. Show the balance factor at each node and illustrate every rotation (LL, RR, LR, RL) performed during insertion.',
    answerKey:
      '1. Insert 45, 22, 68, 12, 34 -> All balanced (BF in {-1,0,1}).\n2. Insert 29 -> 22 has BF = -2 (right-heavy), 34 has BF = +1 (left-heavy) => RL imbalance at 22? Let us trace: 22->right=34, 34->left=29. Actually 45->left=22; 22->right=34; 34->left=29. At node 45: left height = 3 (22->34->29), right height = 1 (68) => BF(45) = +2, BF(22) = -1 => LR Rotation at 45! Left-rotate(22) then Right-rotate(45), making 34 the new root with left 22(12,29) and right 45(68).\n3. Insert 31 -> attaches right of 29; tree remains balanced with BF within [-1,1].',
    rubric: [
      { step: 'Step-by-step tree state prior to imbalance', marks: 3 },
      { step: 'Correct balance factor identification (BF = +2 at 45, -1 at 22)', marks: 3 },
      { step: 'LR double rotation & final balanced AVL tree', marks: 4 },
    ],
    status: 'Approved',
    diversityScore: 93,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-20',
    usageCount: 3,
    courseOutcome: 'CO2',
  },
  {
    id: 'Q-DSA-302',
    subjectId: 'sub-dsa',
    unitId: 'dsa-u4',
    unitNumber: 4,
    topicName: 'Optimal Substructure & Memoization',
    marks: 16,
    difficulty: 'Hard',
    bloomLevel: 'Analyze',
    questionType: 'Numerical',
    prompt:
      'Solve the 0/1 Knapsack problem using bottom-up Dynamic Programming for capacity W = 7 and items (weight, value): I1(1,1), I2(3,4), I3(4,5), I4(5,7). Construct the complete DP table, trace back the selected optimal subset, and analyze time and space complexity.',
    answerKey:
      'Recurrence: dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]).\nRow 0: [0,0,0,0,0,0,0,0]\nRow 1 (w=1,v=1): [0,1,1,1,1,1,1,1]\nRow 2 (w=3,v=4): [0,1,1,4,5,5,5,5]\nRow 3 (w=4,v=5): [0,1,1,4,5,6,6,9]\nRow 4 (w=5,v=7): [0,1,1,4,5,7,8,9]\nOptimal Value = 9. Traceback from dp[4][7]=9 == dp[3][7] => I4 excluded. dp[3][7]=9 != dp[2][7]=5 => I3(4,5) selected, remaining w=3. dp[2][3]=4 != dp[1][3]=1 => I2(3,4) selected. Subset: {I2, I3}, total weight 7, value 9. Time: O(nW) pseudo-polynomial; Space: O(nW) (reducible to O(W)).',
    rubric: [
      { step: 'DP recurrence relation & base cases', marks: 3 },
      { step: 'Complete 5x8 DP table computation', marks: 6 },
      { step: 'Optimal subset traceback {I2, I3} = 9', marks: 4 },
      { step: 'Pseudo-polynomial O(nW) complexity & space optimization analysis', marks: 3 },
    ],
    status: 'Approved',
    diversityScore: 95,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-28',
    usageCount: 2,
    courseOutcome: 'CO4',
  },
  {
    id: 'Q-DSA-303',
    subjectId: 'sub-dsa',
    unitId: 'dsa-u3',
    unitNumber: 3,
    topicName: 'Shortest Paths & Minimum Spanning Trees',
    marks: 2,
    difficulty: 'Easy',
    bloomLevel: 'Understand',
    questionType: 'Theory',
    prompt: 'Why does Dijkstra’s greedy shortest-path algorithm fail when a graph contains negative-weight edges?',
    answerKey:
      'Dijkstra permanently finalizes a vertex once popped from the min-priority queue, assuming path costs monotonically increase. A negative edge explored later can offer a shorter path to an already finalized vertex, violating this invariant.',
    rubric: [
      { step: 'Greedy finalization assumption (monotonic path cost)', marks: 1 },
      { step: 'Counter-example explanation with negative edge relaxation', marks: 1 },
    ],
    status: 'Approved',
    diversityScore: 88,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-16',
    usageCount: 5,
    courseOutcome: 'CO3',
  },
  {
    id: 'Q-DSA-304',
    subjectId: 'sub-dsa',
    unitId: 'dsa-u5',
    unitNumber: 5,
    topicName: 'P, NP, NP-Hard & Reductions',
    marks: 8,
    difficulty: 'Hard',
    bloomLevel: 'Evaluate',
    questionType: 'Theory',
    prompt:
      'Evaluate the difference between NP-Complete and NP-Hard problems. If an engineer proves a new scheduling problem is NP-Hard, what practical algorithmic strategies should be adopted in production?',
    answerKey:
      'NP-Complete problems belong to NP and every problem in NP reduces to them in polynomial time (verifiable in poly-time). NP-Hard problems are at least as hard as NP-Complete problems but need not lie in NP (e.g., Halting Problem).\nProduction strategies: (1) Constant-factor approximation algorithms, (2) Fixed-parameter tractability (FPT), (3) Heuristics / Branch-and-Bound / ILP solvers for structured inputs, (4) Special-case restrictions (e.g., DAGs or trees).',
    rubric: [
      { step: 'Formal comparison of NP, NP-Complete, and NP-Hard', marks: 4 },
      { step: 'Practical mitigation strategies (approximation, heuristics, FPT)', marks: 4 },
    ],
    status: 'Approved',
    diversityScore: 91,
    createdBy: 'Prof. Vikram Menon',
    createdAt: '2026-12-02',
    usageCount: 1,
    courseOutcome: 'CO5',
  },
  {
    id: 'Q-DSA-305',
    subjectId: 'sub-dsa',
    unitId: 'dsa-u1',
    unitNumber: 1,
    topicName: 'Recurrence Relations & Master Theorem',
    marks: 1,
    difficulty: 'Easy',
    bloomLevel: 'Apply',
    questionType: 'Numerical',
    prompt: 'Apply the Master Theorem to solve the recurrence T(n) = 4T(n/2) + n^2.',
    answerKey: 'Here a = 4, b = 2, so n^(log_b a) = n^2. Since f(n) = Theta(n^2), Case 2 applies: T(n) = Theta(n^2 log n).',
    rubric: [{ step: 'Case 2 Master Theorem identification and Theta(n^2 log n) bound', marks: 1 }],
    status: 'Approved',
    diversityScore: 85,
    createdBy: 'Dr. Ananya Rao',
    createdAt: '2026-11-12',
    usageCount: 4,
    courseOutcome: 'CO1',
  },

  // CN Questions
  {
    id: 'Q-CN-401',
    subjectId: 'sub-cn',
    unitId: 'cn-u3',
    unitNumber: 3,
    topicName: 'IPv4 Addressing, CIDR & NAT',
    marks: 10,
    difficulty: 'Medium',
    bloomLevel: 'Apply',
    questionType: 'Numerical',
    prompt:
      'An organization is allocated CIDR block 192.168.16.0/22. Using Variable Length Subnet Masking (VLSM), allocate subnets for: Dept A (240 hosts), Dept B (110 hosts), Dept C (55 hosts), and 2 point-to-point WAN links (2 hosts each). Specify network address, prefix length, and usable host range for each.',
    answerKey:
      'Allocate largest requirements first:\n1. Dept A (240 hosts => needs 256 IPs, /24): 192.168.16.0/24 (Usable: .16.1 – .16.254)\n2. Dept B (110 hosts => needs 128 IPs, /25): 192.168.17.0/25 (Usable: .17.1 – .17.126)\n3. Dept C (55 hosts => needs 64 IPs, /26): 192.168.17.128/26 (Usable: .17.129 – .17.190)\n4. WAN Link 1 (2 hosts => /30): 192.168.17.192/30 (Usable: .17.193 – .17.194)\n5. WAN Link 2 (2 hosts => /30): 192.168.17.196/30 (Usable: .17.197 – .17.198).',
    rubric: [
      { step: 'Dept A (/24) allocation & host range', marks: 2 },
      { step: 'Dept B (/25) allocation & host range', marks: 3 },
      { step: 'Dept C (/26) allocation & host range', marks: 3 },
      { step: 'Two WAN /30 subnets without overlap', marks: 2 },
    ],
    status: 'Approved',
    diversityScore: 94,
    createdBy: 'Prof. Karthik Subramanian',
    createdAt: '2026-11-22',
    usageCount: 3,
    courseOutcome: 'CO3',
  },
  {
    id: 'Q-CN-402',
    subjectId: 'sub-cn',
    unitId: 'cn-u4',
    unitNumber: 4,
    topicName: 'TCP Congestion Control Algorithms',
    marks: 16,
    difficulty: 'Hard',
    bloomLevel: 'Analyze',
    questionType: 'Scenario-based',
    prompt:
      'A TCP Reno sender has MSS = 1 KB and ssthresh = 16 KB. It starts in Slow Start at cwnd = 1 KB. At RTT 5, 3 duplicate ACKs arrive; at RTT 8, a retransmission timeout occurs. Trace cwnd and ssthresh across RTT 1 to RTT 10 and analyze why Reno throughput degrades on high-BDP satellite links.',
    answerKey:
      'Trace:\n- RTT 1: cwnd = 1 KB (Slow Start)\n- RTT 2: cwnd = 2 KB\n- RTT 3: cwnd = 4 KB\n- RTT 4: cwnd = 8 KB\n- RTT 5: cwnd reaches 16 KB -> 3 Dup ACKs! Fast Retransmit: ssthresh = 16/2 = 8 KB, cwnd = 8 + 3 = 11 KB (Fast Recovery), settles to 8 KB at RTT 6 (Congestion Avoidance).\n- RTT 6: cwnd = 8 KB, RTT 7: cwnd = 9 KB\n- RTT 8: Timeout! ssthresh = 9/2 = 4 KB (floor), cwnd = 1 KB (Slow Start).\n- RTT 9: cwnd = 2 KB, RTT 10: cwnd = 4 KB.\nHigh-BDP analysis: Linear +1 MSS/RTT AIMD recovery after halving cwnd takes thousands of RTTs on long fat pipes; random wireless/link loss is misinterpreted as congestion.',
    rubric: [
      { step: 'Slow Start exponential ramp RTT 1–4', marks: 3 },
      { step: 'Fast Retransmit / Fast Recovery at RTT 5 (3 Dup ACKs)', marks: 5 },
      { step: 'Timeout reset & Congestion Avoidance trace RTT 6–10', marks: 4 },
      { step: 'High-BDP bottleneck & AIMD recovery limitation analysis', marks: 4 },
    ],
    status: 'Approved',
    diversityScore: 96,
    createdBy: 'Prof. Karthik Subramanian',
    createdAt: '2026-11-27',
    usageCount: 2,
    courseOutcome: 'CO4',
  },
  {
    id: 'Q-CN-403',
    subjectId: 'sub-cn',
    unitId: 'cn-u2',
    unitNumber: 2,
    topicName: 'Error Detection & Sliding Window ARQ',
    marks: 8,
    difficulty: 'Medium',
    bloomLevel: 'Apply',
    questionType: 'Numerical',
    prompt:
      'A 1000-byte frame is transmitted over a 10 Mbps satellite link with one-way propagation delay of 250 ms. Calculate the link utilization for Stop-and-Wait ARQ and find the minimum sender window size W needed in Selective Repeat ARQ to achieve 100% utilization.',
    answerKey:
      '1. Frame size L = 1000 * 8 = 8000 bits. Transmission time T_t = 8000 / (10 * 10^6) = 0.8 ms.\n2. Round-trip propagation delay 2*T_p = 500 ms. Neglecting ACK T_t, a = T_p / T_t = 250 / 0.8 = 312.5.\n3. Stop-and-Wait Utilization U = 1 / (1 + 2a) = 1 / 626 = 0.16%.\n4. For 100% utilization: W >= 1 + 2a = 626 frames (10-bit sequence numbers needed since 2^k >= 2W = 1252 => k = 11 bits).',
    rubric: [
      { step: 'Calculating T_t = 0.8 ms and dimensionless ratio a = 312.5', marks: 3 },
      { step: 'Stop-and-Wait utilization U = 0.16%', marks: 2 },
      { step: 'Minimum window size W = 626 frames & sequence bits', marks: 3 },
    ],
    status: 'Approved',
    diversityScore: 91,
    createdBy: 'Prof. Karthik Subramanian',
    createdAt: '2026-12-01',
    usageCount: 2,
    courseOutcome: 'CO2',
  },
  {
    id: 'Q-CN-404',
    subjectId: 'sub-cn',
    unitId: 'cn-u5',
    unitNumber: 5,
    topicName: 'DNS, HTTP/2, QUIC & SMTP',
    marks: 2,
    difficulty: 'Easy',
    bloomLevel: 'Remember',
    questionType: 'Theory',
    prompt: 'State two key performance advantages of HTTP/2 over HTTP/1.1.',
    answerKey:
      '1. Binary framing with stream multiplexing allows multiple concurrent requests/responses over a single TCP connection, eliminating HTTP-layer head-of-line blocking.\n2. HPACK header compression reduces redundant header overhead across repeated requests.',
    rubric: [
      { step: 'Stream multiplexing over single TCP connection', marks: 1 },
      { step: 'HPACK header compression / server push', marks: 1 },
    ],
    status: 'Pending Review',
    diversityScore: 87,
    createdBy: 'Prof. Karthik Subramanian',
    createdAt: '2026-12-06',
    usageCount: 0,
    courseOutcome: 'CO5',
  },
];

export const INITIAL_DOCUMENTS: UploadedDocument[] = [
  {
    id: 'doc-1',
    fileName: 'CS601_CNS_R2023_Official_Syllabus.pdf',
    category: 'Syllabus PDF',
    subjectId: 'sub-cns',
    uploadedBy: 'Dr. Ananya Rao',
    uploadedAt: '2026-11-10',
    fileSize: '1.4 MB',
    pages: 12,
    status: 'Analyzed',
    extractedTopicsCount: 11,
  },
  {
    id: 'doc-2',
    fileName: 'CS601_EndSem_Nov2025_QuestionPaper.pdf',
    category: 'Previous Question Paper',
    subjectId: 'sub-cns',
    uploadedBy: 'Dr. Ananya Rao',
    uploadedAt: '2026-11-14',
    fileSize: '840 KB',
    pages: 4,
    status: 'Analyzed',
    extractedTopicsCount: 15,
  },
  {
    id: 'doc-3',
    fileName: 'CS402_DBMS_Module_1_to_5_Syllabus.pdf',
    category: 'Syllabus PDF',
    subjectId: 'sub-dbms',
    uploadedBy: 'Dr. Siddharth Nair',
    uploadedAt: '2026-11-15',
    fileSize: '1.1 MB',
    pages: 9,
    status: 'Analyzed',
    extractedTopicsCount: 10,
  },
  {
    id: 'doc-4',
    fileName: 'CS301_DSA_Dynamic_Programming_Notes.pdf',
    category: 'Lecture Notes',
    subjectId: 'sub-dsa',
    uploadedBy: 'Dr. Ananya Rao',
    uploadedAt: '2026-11-22',
    fileSize: '3.2 MB',
    pages: 38,
    status: 'Analyzed',
    extractedTopicsCount: 8,
  },
  {
    id: 'doc-5',
    fileName: 'CS503_Computer_Networks_Syllabus_2026.pdf',
    category: 'Syllabus PDF',
    subjectId: 'sub-cn',
    uploadedBy: 'Prof. Karthik Subramanian',
    uploadedAt: '2026-12-04',
    fileSize: '980 KB',
    pages: 10,
    status: 'Ready',
  },
  {
    id: 'doc-6',
    fileName: 'CS402_DBMS_MidSem_Spring2025.pdf',
    category: 'Previous Question Paper',
    subjectId: 'sub-dbms',
    uploadedBy: 'Dr. Siddharth Nair',
    uploadedAt: '2026-12-06',
    fileSize: '620 KB',
    pages: 3,
    status: 'Analyzed',
    extractedTopicsCount: 9,
  },
];

export const INITIAL_PATTERNS: ExamPattern[] = [
  {
    id: 'pat-endsem-100',
    name: 'University End-Semester Examination (100 Marks)',
    examType: 'End-Semester',
    totalMarks: 100,
    durationMinutes: 180,
    isDefault: true,
    instructions: [
      'Answer ALL questions from Part A (10 × 2 = 20 Marks).',
      'Answer ALL five questions from Part B (5 × 16 = 80 Marks).',
      'Assume suitable missing engineering data if necessary and state assumptions clearly.',
    ],
    sections: [
      {
        id: 'sec-a',
        label: 'Part A',
        title: 'Short Answer Questions (Compulsory)',
        questionCount: 10,
        marksPerQuestion: 2,
        hasChoice: false,
      },
      {
        id: 'sec-b',
        label: 'Part B',
        title: 'Descriptive, Analytical & Design Questions',
        questionCount: 5,
        marksPerQuestion: 16,
        hasChoice: true,
        choiceNote: 'One question from each unit (Either/Or format in final booklet)',
      },
    ],
  },
  {
    id: 'pat-midsem-50',
    name: 'Mid-Semester Assessment Pattern (50 Marks)',
    examType: 'Mid-Semester',
    totalMarks: 50,
    durationMinutes: 90,
    instructions: [
      'Part A carries 5 compulsory 2-mark questions.',
      'Part B carries 4 analytical questions of 10 marks each.',
    ],
    sections: [
      {
        id: 'sec-mid-a',
        label: 'Part A',
        title: 'Core Concepts & Definitions',
        questionCount: 5,
        marksPerQuestion: 2,
        hasChoice: false,
      },
      {
        id: 'sec-mid-b',
        label: 'Part B',
        title: 'Applied & Numerical Problems',
        questionCount: 4,
        marksPerQuestion: 10,
        hasChoice: false,
      },
    ],
  },
  {
    id: 'pat-cia-30',
    name: 'Continuous Internal Assessment (30 Marks)',
    examType: 'Internal Assessment',
    totalMarks: 30,
    durationMinutes: 60,
    instructions: [
      'Answer all questions in Section I and Section II.',
      'Scientific calculators are permitted.',
    ],
    sections: [
      {
        id: 'sec-cia-1',
        label: 'Section I',
        title: 'Objective & Rapid Conceptual Check',
        questionCount: 6,
        marksPerQuestion: 1,
        hasChoice: false,
      },
      {
        id: 'sec-cia-2',
        label: 'Section II',
        title: 'Problem Solving & Case Evaluation',
        questionCount: 3,
        marksPerQuestion: 8,
        hasChoice: false,
      },
    ],
  },
];

export const INITIAL_EXAM_PAPERS: ExamPaper[] = [
  {
    id: 'EP-2026-CNS-01',
    title: 'CS601 End-Semester Examination — Set A',
    subjectId: 'sub-cns',
    patternId: 'pat-endsem-100',
    academicTerm: 'Odd Semester 2026–27',
    examDate: '2026-12-18',
    durationMinutes: 180,
    totalMarks: 100,
    instructions: INITIAL_PATTERNS[0].instructions,
    status: 'Finalized',
    createdAt: '2026-12-05',
    sections: [
      {
        sectionId: 'sec-a',
        label: 'Part A',
        title: 'Short Answer Questions (Compulsory)',
        marksPerQuestion: 2,
        targetCount: 2,
        questionIds: ['Q-CNS-101', 'Q-CNS-108'],
      },
      {
        sectionId: 'sec-b',
        label: 'Part B',
        title: 'Descriptive, Analytical & Design Questions',
        marksPerQuestion: 16,
        targetCount: 2,
        questionIds: ['Q-CNS-103', 'Q-CNS-105'],
      },
    ],
  },
  {
    id: 'EP-2026-DBMS-02',
    title: 'CS402 Mid-Semester Assessment — Batch I',
    subjectId: 'sub-dbms',
    patternId: 'pat-midsem-50',
    academicTerm: 'Even Semester 2026–27',
    examDate: '2026-12-22',
    durationMinutes: 90,
    totalMarks: 50,
    instructions: INITIAL_PATTERNS[1].instructions,
    status: 'Draft',
    createdAt: '2026-12-07',
    sections: [
      {
        sectionId: 'sec-mid-a',
        label: 'Part A',
        title: 'Core Concepts & Definitions',
        marksPerQuestion: 2,
        targetCount: 1,
        questionIds: ['Q-DBMS-204'],
      },
      {
        sectionId: 'sec-mid-b',
        label: 'Part B',
        title: 'Applied & Numerical Problems',
        marksPerQuestion: 10,
        targetCount: 1,
        questionIds: ['Q-DBMS-201'],
      },
    ],
  },
];

export const INITIAL_FACULTY: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Dr. Ananya Rao',
    email: 'ananya.rao@cse.inst.edu',
    role: 'Faculty',
    designation: 'Associate Professor',
    assignedSubjectIds: ['sub-cns', 'sub-dsa'],
    questionsAuthored: 48,
    status: 'Active',
  },
  {
    id: 'fac-2',
    name: 'Dr. Siddharth Nair',
    email: 'siddharth.nair@cse.inst.edu',
    role: 'Faculty',
    designation: 'Assistant Professor (Sr.)',
    assignedSubjectIds: ['sub-dbms'],
    questionsAuthored: 36,
    status: 'Active',
  },
  {
    id: 'fac-3',
    name: 'Prof. Karthik Subramanian',
    email: 'karthik.s@cse.inst.edu',
    role: 'Faculty',
    designation: 'Associate Professor',
    assignedSubjectIds: ['sub-cn'],
    questionsAuthored: 29,
    status: 'Active',
  },
  {
    id: 'fac-4',
    name: 'Prof. Vikram Menon',
    email: 'hod.cse@cse.inst.edu',
    role: 'HOD',
    designation: 'Professor & HOD (CSE)',
    assignedSubjectIds: ['sub-cns', 'sub-dsa'],
    questionsAuthored: 62,
    status: 'Active',
  },
  {
    id: 'fac-5',
    name: 'Dr. Meera Deshmukh',
    email: 'meera.d@cse.inst.edu',
    role: 'Faculty',
    designation: 'Assistant Professor',
    assignedSubjectIds: ['sub-dbms', 'sub-cn'],
    questionsAuthored: 19,
    status: 'On Leave',
  },
];

export const INITIAL_ACTIVITIES: ActivityLogItem[] = [
  {
    id: 'act-1',
    actor: 'Dr. Ananya Rao',
    action: 'Generated 4 Bloom-aligned questions for',
    target: 'CS601 · Unit 4 (TLS 1.3 & IPsec)',
    timestamp: '18 mins ago',
    category: 'generation',
  },
  {
    id: 'act-2',
    actor: 'Prof. Vikram Menon',
    action: 'Approved End-Semester paper blueprint for',
    target: 'CS601 · Set A (100 Marks)',
    timestamp: '1 hour ago',
    category: 'paper',
  },
  {
    id: 'act-3',
    actor: 'Prof. Karthik Subramanian',
    action: 'Uploaded updated syllabus PDF for',
    target: 'CS503 · Computer Networks',
    timestamp: '3 hours ago',
    category: 'upload',
  },
  {
    id: 'act-4',
    actor: 'Dr. Siddharth Nair',
    action: 'Published rubric & answer key for',
    target: 'CS402 · ARIES Crash Recovery (16M)',
    timestamp: 'Yesterday',
    category: 'approval',
  },
];

export const BLOOM_METADATA: Record<
  BloomLevel,
  { code: string; verbs: string[]; description: string; colorClass: string; barColor: string }
> = {
  Remember: {
    code: 'L1',
    verbs: ['Define', 'State', 'List', 'Recall'],
    description: 'Retrieve factual definitions, terminology, and protocol constants.',
    colorClass: 'bg-slate-100 text-slate-700 border-slate-300',
    barColor: '#64748b',
  },
  Understand: {
    code: 'L2',
    verbs: ['Explain', 'Contrast', 'Summarize', 'Interpret'],
    description: 'Demonstrate conceptual grasp of mechanisms and trade-offs.',
    colorClass: 'bg-sky-50 text-sky-800 border-sky-200',
    barColor: '#0284c7',
  },
  Apply: {
    code: 'L3',
    verbs: ['Compute', 'Solve', 'Construct', 'Trace'],
    description: 'Execute algorithms, derivations, and numerical calculations.',
    colorClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    barColor: '#4f46e5',
  },
  Analyze: {
    code: 'L4',
    verbs: ['Analyze', 'Decompose', 'Compare', 'Diagnose'],
    description: 'Examine system interactions, complexity bounds, and structural properties.',
    colorClass: 'bg-violet-50 text-violet-800 border-violet-200',
    barColor: '#7c3aed',
  },
  Evaluate: {
    code: 'L5',
    verbs: ['Evaluate', 'Critique', 'Justify', 'Assess'],
    description: 'Judge security postures, failure modes, and architectural trade-offs.',
    colorClass: 'bg-amber-50 text-amber-800 border-amber-200',
    barColor: '#d97706',
  },
  Create: {
    code: 'L6',
    verbs: ['Design', 'Architect', 'Formulate', 'Synthesize'],
    description: 'Synthesize original schemas, security topologies, or protocol solutions.',
    colorClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    barColor: '#059669',
  },
};

// Context-aware generator builder for realistic mock AI generation
export function synthesizeMockQuestions(params: {
  subject: Subject;
  unitId: string;
  topicName: string;
  marks: MarkValue;
  difficulty: DifficultyLevel;
  bloomLevel: BloomLevel;
  questionType: QuestionType;
  count: number;
  authorName: string;
}): QuestionItem[] {
  const unit =
    params.subject.units.find((u) => u.id === params.unitId) || params.subject.units[0];
  const topicObj =
    unit.topics.find((t) => t.title === params.topicName) || unit.topics[0];
  const subtopics = topicObj?.subtopics ?? [unit.title];
  const co = topicObj?.courseOutcome ?? `CO${unit.number}`;

  const verbs = BLOOM_METADATA[params.bloomLevel].verbs;
  const results: QuestionItem[] = [];

  for (let i = 0; i < params.count; i++) {
    const subtopic = subtopics[i % subtopics.length];
    const verb = verbs[i % verbs.length];
    const uid = `Q-${params.subject.shortName}-${Math.floor(500 + Math.random() * 499)}`;

    let prompt = '';
    let answerKey = '';
    let rubric: { step: string; marks: number }[] = [];

    if (params.questionType === 'Numerical') {
      prompt = `${verb} a step-by-step ${params.difficulty.toLowerCase()}-level problem on ${subtopic} (${topicObj.title}). Given realistic parameters for ${params.subject.shortName}, calculate the exact output, verify intermediate states, and state the final result.`;
      answerKey = `Step 1: Identify given parameters and governing equations for ${subtopic}.\nStep 2: Apply the formal procedure iteratively while documenting intermediate transitions.\nStep 3: Verify boundary conditions and report the final computed value with appropriate units.`;
    } else if (params.questionType === 'Scenario-based') {
      prompt = `A production ${params.subject.shortName} system relies on ${subtopic} within ${topicObj.title}. ${verb} an engineering solution addressing a real-world bottleneck (high concurrency, fault tolerance, or adversarial threat), justifying your design choices against alternative approaches.`;
      answerKey = `1. Problem Context: Identify the failure or scalability bottleneck in ${subtopic}.\n2. Proposed Solution: Detail the architecture/protocol flow incorporating ${subtopics.join(', ')}.\n3. Comparative Justification: Contrast latency, correctness, and operational overhead against standard baselines.`;
    } else {
      prompt = `${verb} the working principles of ${subtopic} under ${topicObj.title}. Highlight key invariants, structural properties, and practical implications in modern ${params.subject.name} systems.`;
      answerKey = `1. Core Concept: Precise technical formulation of ${subtopic}.\n2. Mechanism & Invariants: Detailed breakdown of operational steps and edge cases.\n3. Engineering Impact: Summary of performance, security, or correctness guarantees.`;
    }

    if (params.marks === 1) {
      rubric = [{ step: `Concise, accurate statement on ${subtopic}`, marks: 1 }];
    } else if (params.marks === 2) {
      rubric = [
        { step: `Core definition or formula for ${subtopic}`, marks: 1 },
        { step: `Primary implication or example`, marks: 1 },
      ];
    } else if (params.marks === 8) {
      rubric = [
        { step: `Theoretical foundation & problem setup`, marks: 2 },
        { step: `Core derivation / mechanism walkthrough`, marks: 4 },
        { step: `Verification & comparative remarks`, marks: 2 },
      ];
    } else if (params.marks === 10) {
      rubric = [
        { step: `Parameter formulation & structural layout`, marks: 3 },
        { step: `Detailed execution / proof steps`, marks: 5 },
        { step: `Boundary verification & conclusion`, marks: 2 },
      ];
    } else {
      rubric = [
        { step: `System assumptions & conceptual architecture`, marks: 4 },
        { step: `Deep analytical derivation / design specification`, marks: 8 },
        { step: `Edge-case evaluation & complexity/security trade-offs`, marks: 4 },
      ];
    }

    results.push({
      id: uid,
      subjectId: params.subject.id,
      unitId: unit.id,
      unitNumber: unit.number,
      topicName: topicObj.title,
      marks: params.marks,
      difficulty: params.difficulty,
      bloomLevel: params.bloomLevel,
      questionType: params.questionType,
      prompt,
      answerKey,
      rubric,
      status: 'Pending Review',
      diversityScore: 87 + ((i * 3) % 11),
      createdBy: params.authorName,
      createdAt: new Date().toISOString().slice(0, 10),
      usageCount: 0,
      courseOutcome: co,
    });
  }

  return results;
}
