/**
 * ADVANCED ML & LLM MIDTERM PREP - QUIZ & MOCK EXAM ENGINE
 * Comprehensive Question Bank & Test Engine with instant feedback and detailed Thai explanations.
 */

const QuizBank = {
  // Chapter 1: LLM Foundations
  ch1: [
    {
      id: "c1_q1",
      question: "ข้อใดคือความแตกต่างหลักและข้อได้เปรียบที่สำคัญที่สุดของ Transformer เหนือสถาปัตยกรรม Recurrent Neural Network (RNN)?",
      options: [
        "RNN ใช้พารามิเตอร์น้อยกว่า แต่ Transformer ไม่สามารถประมวลผลข้อมูลลำดับ (Sequence) ได้",
        "Transformer สามารถประมวลผลข้อมูลทุกตำแหน่งได้แบบคู่ขนาน (Parallel Processing) และขจัดปัญหา Gradient Vanishing ผ่าน Self-Attention",
        "RNN สามารถจดจำข้อมูลระยะยาว (Long-range dependencies) ได้ดีกว่า Transformer เสมอ",
        "Transformer ใช้เฉพาะ Convolutional Layer ทำให้ประหยัดหน่วยความจำมากกว่า"
      ],
      answer: 1,
      explanation: "RNN มีข้อจำกัดสำคัญคือต้องประมวลผลทีละสเต็ปตามลำดับเวลา (Sequential $t=1, 2, ...$) ทำให้ Train แบบ Parallel บน GPU ไม่ได้ และเกิดปัญหา Vanishing Gradient ในข้อความยาว ขณะที่ Transformer ใช้ Self-Attention ประมวลผลทุกคำพร้อมกันได้แบบคู่ขนาน (Parallelism) และเชื่อมโยงคำทุกตำแหน่งได้โดยตรง"
    },
    {
      id: "c1_q2",
      question: "ในนิยามทางคณิตศาสตร์ของ Language Model การคำนวณความน่าจะเป็นของประโยค $P(w_1, w_2, ..., w_n)$ อาศัยกฎลูกโซ่ (Chain Rule) ตามข้อใด?",
      options: [
        "$P(w_1, ..., w_n) = \\sum_{t=1}^n P(w_t)$",
        "$P(w_1, ..., w_n) = \\prod_{t=1}^n P(w_t | w_1, w_2, ..., w_{t-1})$",
        "$P(w_1, ..., w_n) = \\max_{t} P(w_t | w_{t+1})$",
        "$P(w_1, ..., w_n) = \\frac{1}{n} \\prod_{t=1}^n P(w_t | w_n)$"
      ],
      answer: 1,
      explanation: "Language Model นิยามการกระจายความน่าจะเป็นร่วมของลำดับคำโดยใช้ Autoregressive Factorization: $P(w_1, ..., w_n) = \\prod_{t=1}^n P(w_t | w_1, ..., w_{t-1})$ ซึ่งเป็นการทำนายคำถัดไปโดยอิงจากประวัติคำที่เกิดขึ้นก่อนหน้าทั้งหมด"
    },
    {
      id: "c1_q3",
      question: "ขั้นตอนใน LLM Training Pipeline ข้อใดที่ทำหน้าที่สอนให้โมเดลเข้าใจคำสั่งและตอบสนองต่อคำถามของผู้ใช้อย่างเป็นธรรมชาติ (Instruction Following)?",
      options: [
        "Pre-training (Next Token Prediction บนคลังข้อความขนาดใหญ่)",
        "Supervised Fine-Tuning (SFT / Instruction Tuning)",
        "Tokenization (BPE Encoding)",
        "Quantization (FP16 เป็น INT4)"
      ],
      answer: 1,
      explanation: "Pre-training ทำหน้าที่สร้างพื้นฐานความรู้ทางภาษาจาก Text ทั่วไป (ทำนายคำถัดไป) ส่วน SFT (Supervised Fine-Tuning / Instruction Tuning) คือขั้นตอนที่นำชุดข้อมูล Prompt-Response ที่มีผู้เชี่ยวชาญสร้างขึ้น มาฝึกให้โมเดลเข้าใจบทบาทการเป็นผู้ช่วยและตอบคำถามตามคำสั่งได้อย่างถูกต้อง"
    }
  ],

  // Chapter 2: Data Processing for LLMs
  ch2: [
    {
      id: "c2_q1",
      question: "เพราะเหตุใดข้อความภาษาไทยที่มีจำนวนตัวอักษรเท่ากับภาษาอังกฤษ จึงมักถูกแปลงเป็นจำนวน Token (Token Count) มากกว่าภาษาอังกฤษใน Tokenizer เช่น BPE (cl100k_base)?",
      options: [
        "ภาษาไทยไม่มีการเว้นวรรคระหว่างคำและตัวอักขระมีรูปแบบซับซ้อน ทำให้ BPE ที่เทรนบนข้อมูลภาษาอังกฤษเป็นหลักต้องแตกเป็น Subword/Byte ย่อยๆ จำนวนมาก",
        "ภาษาไทยมีสระและพยัญชนะน้อยกว่าภาษาอังกฤษ ทำให้ Tokenizer สับสน",
        "Token ของภาษาไทยถูกกำหนดให้มีขนาดคงที่ 1 Token = 1 ตัวอักษรเสมอ",
        "ภาษาไทยไม่รองรับการแปลงเป็น UTF-8"
      ],
      answer: 0,
      explanation: "เนื่องจาก Vocabulary ของ BPE (เช่น cl100k_base ของ GPT) ส่วนใหญ่สร้างจากข้อมูลภาษาอังกฤษและภาษาที่มีช่องว่างแบ่งคำ เมื่อประมวลผลภาษาไทยที่ไม่มีการเว้นวรรคและมีความถี่ในคลังคำศัพท์เดิมน้อย Tokenizer จะต้องตัดคำไทยแตกย่อยเป็นระดับพยางค์ อักขระ หรือไบต์ (Fragmentation) ส่งผลให้จำนวน Token สูงกว่าภาษาอังกฤษถึง 2-3 เท่าในใจความเดียวกัน"
    },
    {
      id: "c2_q2",
      question: "เทคนิค 'Sliding Window Chunking with Overlap' ถูกนำมาใช้เพื่อแก้ไขปัญหาใดเป็นหลัก?",
      options: [
        "แก้ปัญหาการเกิด Gradient Exploding ในระหว่างการเทรน",
        "แก้ปัญหา Boundary Problem (ข้อมูลสำคัญหรือบริบทถูกตัดขาดตรงรอยต่อระหว่าง Chunk)",
        "ลดขนาดของ Vector Database ให้เล็กลง 50%",
        "เพิ่มความเร็วในการทำ Pre-training"
      ],
      answer: 1,
      explanation: "Boundary Problem คือปัญหาที่ประโยคสำคัญหรือความหมายที่ต่อเนื่องกันถูกตัดแบ่งครึ่งอยู่ตรงรอยต่อของ Chunk ทำให้ทั้ง 2 Chunk ขาดบริบทที่สมบูรณ์ การทำ Overlap (เช่น 10-20%) จะช่วยให้ข้อความตรงรอยต่อถูกเก็บซ้ำในทั้งสอง Chunk ทำให้ระบบ Retrieval ค้นหาเจอได้อย่างครบถ้วน"
    },
    {
      id: "c2_q3",
      question: "หากต้องการตรวจจับเอกสารซ้ำแบบ 'Exact Duplicate' (ข้อความเหมือนกันทุกประการ) และ 'Near Duplicate' (ข้อความคล้ายกันมาก) ควรใช้วิธีการใดตามลำดับ?",
      options: [
        "Exact Duplicate ใช้ MD5 Hashing, Near Duplicate ใช้ Text Similarity Ratio / Cosine Similarity",
        "Exact Duplicate ใช้ BM25, Near Duplicate ใช้ Softmax",
        "Exact Duplicate ใช้ Cross-Encoder, Near Duplicate ใช้ TF-IDF",
        "Exact Duplicate ใช้ Sliding Window, Near Duplicate ใช้ Tokenizer"
      ],
      answer: 0,
      explanation: "Exact Duplicate ตรวจสอบได้รวดเร็วระดับ $O(1)$ โดยการนำข้อความที่ Normalized แล้วมาคำนวณค่า Hash (เช่น MD5/SHA256) ส่วน Near Duplicate ต้องใช้การวัดความคล้ายคลึงของสายอักขระ (เช่น difflib SequenceMatcher, Levenshtein, MinHash หรือ Cosine Similarity ของเวกเตอร์)"
    }
  ],

  // Chapter 3: Attention Mechanism & Transformer Deep Dive
  ch3: [
    {
      id: "c3_q1",
      question: "ในสูตร Scaled Dot-Product Attention: $\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V$ เหตุผลสำคัญที่สุดของการหารด้วย $\\sqrt{d_k}$ (Scaling Factor) คืออะไร?",
      options: [
        "เพื่อแปลงมิติของ Matrix ให้มีขนาดเท่ากับมิติของ Value Matrix $V$",
        "เพื่อป้องกันไม่ให้ผลคูณ Dot Product มีค่าสูงเกินไปเมื่อมิติ $d_k$ มีขนาดใหญ่ ซึ่งจะทำให้ฟังก์ชัน Softmax มีความชันเข้าใกล้ 0 (Vanishing Gradients)",
        "เพื่อทำให้ผลรวมของค่าน้ำหนัก Attention Weight มีค่ามากกว่า 1.0 เสมอ",
        "เพื่อขจัดความจำเป็นในการใช้ Positional Encoding"
      ],
      answer: 1,
      explanation: "เมื่อมิติ $d_k$ มีค่ามาก ผลคูณ Dot Product $Q \\cdot K$ จะมีค่าความแปรปรวน (Variance) เพิ่มขึ้นเป็น $d_k$ ทำให้ค่าใน Matrix พุ่งสูงมาก ส่งผลให้ฟังก์ชัน Softmax ถูกผลักไปยังบริเวณที่มีความชันต่ำมาก (Saturate) จนเกิดปัญหา Vanishing Gradient ระหว่างการ Backpropagation การหารด้วย $\\sqrt{d_k}$ จะช่วยปรับ Variance ให้กลับมาเป็น 1.0 เสมอ"
    },
    {
      id: "c3_q2",
      question: "กำหนด Query เวกเตอร์ $Q_1 = [1, 2]$ และ Key เวกเตอร์ $K_1 = [1, 2]$, $K_2 = [2, 0]$ และมิติ $d_k = 2$ ผลลัพธ์ของค่า Scaled Score $\\frac{Q_1 \\cdot K^T}{\\sqrt{d_k}}$ ของคู่ $(Q_1, K_1)$ มีค่าเท่ากับเท่าใด?",
      options: [
        "$\\frac{5}{\\sqrt{2}} \\approx 3.535$",
        "$\\frac{3}{\\sqrt{2}} \\approx 2.121$",
        "$\\frac{4}{2} = 2.0$",
        "$\\frac{5}{2} = 2.5$"
      ],
      answer: 0,
      explanation: "คำนวณ Dot Product: $Q_1 \\cdot K_1 = (1 \\times 1) + (2 \\times 2) = 1 + 4 = 5$ \nจากนั้นหารด้วย Scaling Factor $\\sqrt{d_k} = \\sqrt{2}$ จะได้ผลลัพธ์ $\\frac{5}{\\sqrt{2}} \\approx 3.535$"
    },
    {
      id: "c3_q3",
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับความแตกต่างระหว่าง Causal (Masked) Self-Attention ใน Decoder กับ Full Self-Attention ใน Encoder?",
      options: [
        "Causal Self-Attention ป้องกันไม่ให้ Token ในตำแหน่งปัจจุบันมองเห็น Token ในอนาคต (ตำแหน่ง $j > i$) โดยกำหนดค่าใน Score Matrix เป็น $-\\infty$ ก่อนเข้า Softmax",
        "Full Self-Attention บังคับให้ดูเฉพาะคำก่อนหน้าเท่านั้น",
        "Causal Masking ทำงานโดยการตัด Value Matrix ทิ้งทั้งหมด",
        "Decoder ไม่จำเป็นต้องใช้ Positional Encoding"
      ],
      answer: 0,
      explanation: "ในการสร้างข้อความแบบ Autoregressive ของ Decoder (เช่น GPT) โมเดลจะต้องทำนายคำถัดไปโดยไม่เห็นเฉลยล่วงหน้า จึงต้องใช้ Masked Multi-Head Attention โดยการใส่ค่า $-\\infty$ ในช่องที่ $j > i$ ของ Attention Score Matrix เพื่อให้หลังผ่าน Softmax ค่าน้ำหนักความสนใจไปยังคำในอนาคตจะมีค่าเป็น 0.0 เสมอ"
    }
  ],

  // Chapter 4: RAG System Development I
  ch4: [
    {
      id: "c4_q1",
      question: "สูตร Reciprocal Rank Fusion (RRF) ใน Hybrid Search: $\\text{RRF\\_Score}(d) = \\sum_{m \\in M} \\frac{1}{k + r_m(d)}$ ค่า $k$ (โดยทั่วไปกำหนด $k=60$) ทำหน้าที่อะไร?",
      options: [
        "เป็นจำนวนเอกสารสูงสุดที่จะดึงมาจากฐานข้อมูล",
        "เป็นค่าคงที่ Smoothing Parameter ป้องกันไม่ให้เอกสารที่ได้อันดับ 1 ในวิธีใดวิธีหนึ่งมีคะแนนโดดเด่นและครอบงำผลลัพธ์มากเกินไป",
        "เป็นมิติของเวกเตอร์ Embedding",
        "เป็นเปอร์เซ็นต์ Overlap ของ Chunk"
      ],
      answer: 1,
      explanation: "ใน RRF ค่า $k$ ทำหน้าที่เป็น Smoothing Parameter หากไม่มีค่า $k$ ผลต่างของอันดับที่ 1 ($1/1 = 1.0$) กับอันดับที่ 2 ($1/2 = 0.5$) จะห่างกันถึง 0.5 ซึ่งมากเกินไป การบวก $k=60$ จะทำให้คะแนนอันดับที่ 1 คือ $1/61 \\approx 0.01639$ และอันดับที่ 2 คือ $1/62 \\approx 0.01612$ ทำให้การผสานอันดับจากหลายระบบ (เช่น BM25 และ Dense) มีความสมดุลและเสถียรภาพสูง"
    },
    {
      id: "c4_q2",
      question: "ในการประเมินผล Retrieval มีข้อคำถามทดสอบ 3 ข้อ โดยระบบค้นพบเอกสารเฉลยที่ถูกต้องอยู่ที่อันดับ Rank ดังนี้: Query 1 อยู่ Rank 1, Query 2 อยู่ Rank 2, Query 3 อยู่ Rank 4 ค่า Mean Reciprocal Rank (MRR) มีค่าเท่ากับเท่าใด?",
      options: [
        "$\\text{MRR} = \\frac{1/1 + 1/2 + 1/4}{3} = \\frac{1.75}{3} \\approx 0.583$",
        "$\\text{MRR} = \\frac{1 + 2 + 4}{3} = 2.333$",
        "$\\text{MRR} = \\frac{1/1 + 1/2 + 0}{3} = 0.500$",
        "$\\text{MRR} = \\frac{1}{4} = 0.250$"
      ],
      answer: 0,
      explanation: "สูตร MRR: $\\text{MRR} = \\frac{1}{|Q|} \\sum_{i=1}^{|Q|} \\frac{1}{\\text{rank}_i} = \\frac{1/1 + 1/2 + 1/4}{3} = \\frac{1.0 + 0.5 + 0.25}{3} = \\frac{1.75}{3} \\approx 0.583$"
    },
    {
      id: "c4_q3",
      question: "เพราะเหตุใดใน Production RAG Pipeline จึงนิยมใช้กลยุทธ์ 'Two-Stage Retrieval' (ดึง Top-20 ด้วย Bi-Encoder / Hybrid แล้วส่งต่อให้ Cross-Encoder Re-ranker เหลือ Top-3)?",
      options: [
        "เพราะ Cross-Encoder มีความแม่นยำสูงมากในการเปรียบเทียบคู่ $(Query, Chunk)$ แบบ Full Attention แต่มีความเร็วในการคำนวณช้า (High Latency) จึงไม่สามารถสแกนเอกสารทั้งฐานข้อมูลได้โดยตรง",
        "เพราะ Bi-Encoder ไม่สามารถสร้างเวกเตอร์ได้",
        "เพราะ Cross-Encoder ใช้พื้นที่จัดเก็บใน Harddisk น้อยกว่า",
        "เพราะทำให้ระบบไม่ต้องใช้ Vector Database"
      ],
      answer: 0,
      explanation: "Bi-Encoder แปลง Query และ Document แยกกันเป็นเวกเตอร์ล่วงหน้า ทำให้ค้นหาในฐานข้อมูลขนาดใหญ่ได้อย่างรวดเร็วระดับมิลลิวินาที ($O(\\log N)$) ส่วน Cross-Encoder จะนำ Query และ Chunk มาต่อกันแล้วส่งเข้า Transformer พร้อมกัน ทำให้จับความสัมพันธ์ระดับคำต่อคำได้แม่นยำสูงสุด แต่กินเวลาประมวลผลสูง จึงเหมาะกับการนำมา Re-rank เฉพาะ Candidate กลุ่มเล็กๆ เช่น Top-20"
    }
  ],

  // Chapter 5: RAG System Development II & 9 Exam Scenarios
  ch5: [
    {
      id: "c5_q1",
      question: "สถานการณ์สอบ (Scenario 5): ผู้ใช้ค้นหา 'ระเบียบการเบิกจ่ายปี 2569' แต่ระบบ Similarity Search ดึงเอกสาร 'ระเบียบการเบิกจ่ายปี 2567' มาตอบ ปัญหานี้เกิดจากสาเหตุใดและควรแก้ไขอย่างไร?",
      options: [
        "เกิดจาก Dense Vector มองว่าคำศัพท์และโครงสร้างประโยคมีความหมายคล้ายกันมากจนแยกความต่างของปีไม่ออก $\\to$ แก้ไขโดยการทำ Metadata Filtering (`year == 2569`) ร่วมกับ Hybrid Search (BM25)",
        "เกิดจาก LLM มี Token ไม่เพียงพอ $\\to$ แก้ไขโดยการเพิ่ม Context Window เป็น 1M tokens",
        "เกิดจาก Softmax มีค่าติดลบ $\\to$ แก้ไขโดยการตัด LayerNorm ออก",
        "เกิดจากไฟล์ PDF มีขนาดใหญ่เกินไป $\\to$ แก้ไขโดยการแปลงเป็นไฟล์ JPG"
      ],
      answer: 0,
      explanation: "Dense Embedding Models มักให้เวกเตอร์ที่ใกล้เคียงกันมากสำหรับประโยคที่มีข้อความเหมือนกันเกือบทั้งหมดยกเว้นตัวเลขปี ทำให้ Cosine Similarity สับสน การแก้ไขที่ถูกต้องคือการติด Metadata ระบุปี พ.ศ. ของเอกสาร แล้วใช้ Metadata Pre-filtering หรือใช้ BM25 (Keyword Search) ที่ให้น้ำหนักกับคำค้นเฉพาะเจาะจง '2569'"
    },
    {
      id: "c5_q2",
      question: "สถานการณ์สอบ (Scenario 7): ระบบ Retrieval ดึงเนื้อหาถูกต้องและครบถ้วนมาให้แล้ว แต่เมื่อ LLM ตอบคำถามกลับมีการแต่งเติมข้อมูลที่ไม่มีอยู่ในเอกสารเข้ามา (Hallucination) ควรแก้ไขที่จุดใดเป็นอันดับแรก?",
      options: [
        "เทรนโมเดล LLM ใหม่ตั้งแต่ต้น (Pretraining)",
        "ปรับปรุง System Prompt ด้วย Guardrails ที่เข้มงวด เช่น 'ตอบเฉพาะข้อมูลที่มีในบริบทที่ให้เท่านั้น หากไม่มีให้ตอบว่าไม่พบข้อมูล และต้องระบุเลข Citation อ้างอิง'",
        "เปลี่ยนตัวจัดการฐานข้อมูลเป็น MySQL",
        "ลดค่า Overlap ใน Chunking ลงเหลือ 0%"
      ],
      answer: 1,
      explanation: "เมื่อ Retrieval ทำงานถูกต้องแล้ว แต่ LLM ยังหลอนคำตอบเสริม สาเหตุหลักมาจาก Prompt ขาดข้อกำหนดขอบเขต (Groundedness Guardrails) การใส่คำสั่งบังคับ Strict Grounding ใน Prompt Template ร่วมกับการลด Temperature (เช่น $T=0.0$ หรือ $0.1$) และบังคับใส่ Citation จะช่วยควบคุมให้ LLM ตอบตรงตามบริบท 100%"
    },
    {
      id: "c5_q3",
      question: "สถานการณ์สอบ (Scenario 6): เอกสารเฉลยที่ถูกต้องตกไปอยู่อันดับ Rank 14 ของการค้นหาแบบ Semantic Search ทำให้หลุดจาก Top-5 ที่ส่งให้ LLM สถาปัตยกรรมใดช่วยแก้ไขปัญหานี้ได้ดีที่สุด?",
      options: [
        "ขยายการดึงข้อมูลรอบแรกเป็น Top-20 แล้วประยุกต์ใช้ Cross-Encoder Re-ranker เพื่อคัดเลือก Top-3 ส่งให้ LLM",
        "ลดขนาด Chunk ให้เหลือ 10 ตัวอักษร",
        "ปิดการทำงานของ Vector Database",
        "ตัด Metadata ทั้งหมดออกจากเอกสาร"
      ],
      answer: 0,
      explanation: "ในฐานข้อมูลขนาดใหญ่ Semantic Search (Dense Retrieval) อาจมีสัญญาณรบกวนทำให้เอกสารที่ถูกต้องตกไปอยู่อันดับ 10-20 การแก้ปัญหามาตรฐานคือขยายหน้าต่าง Candidate เป็น Top-20 แล้วใช้ Cross-Encoder Re-ranking ซึ่งมีความสามารถในการวิเคราะห์ความเกี่ยวข้องเชิงลึก เพื่อดึงเอกสารที่แท้จริงขึ้นมาอยู่ใน Top-3"
    }
  ]
};

// =============================================================================
// FULL MIDTERM MOCK EXAM (20 Curated Questions)
// =============================================================================

const MockExamQuestions = [
  ...QuizBank.ch1,
  ...QuizBank.ch2,
  ...QuizBank.ch3,
  ...QuizBank.ch4,
  ...QuizBank.ch5,
  {
    id: "m_q16",
    question: "ข้อใดคือการเรียงลำดับขั้นตอนใน LLM Data Processing Pipeline 8 ขั้นตอนได้อย่างถูกต้องสมบูรณ์?",
    options: [
      "Collection $\\to$ Cleaning $\\to$ Normalization $\\to$ Chunking $\\to$ Metadata $\\to$ Embedding $\\to$ Vector DB $\\to$ Retrieval/Generation",
      "Embedding $\\to$ Collection $\\to$ Chunking $\\to$ Cleaning $\\to$ Metadata $\\to$ Normalization $\\to$ Vector DB $\\to$ Retrieval",
      "Chunking $\\to$ Metadata $\\to$ Cleaning $\\to$ Normalization $\\to$ Collection $\\to$ Embedding $\\to$ Vector DB $\\to$ Retrieval",
      "Collection $\\to$ Embedding $\\to$ Chunking $\\to$ Cleaning $\\to$ Normalization $\\to$ Metadata $\\to$ Vector DB $\\to$ Retrieval"
    ],
    answer: 0,
    explanation: "ลำดับมาตรฐานของ LLM Data Pipeline 8 ขั้นตอนคือ: 1. Collection $\\to$ 2. Cleaning $\\to$ 3. Normalization $\\to$ 4. Chunking $\\to$ 5. Metadata $\\to$ 6. Embedding $\\to$ 7. Vector Database $\\to$ 8. Retrieval & Generation"
  },
  {
    id: "m_q17",
    question: "ในการคำนวณ Cosine Similarity ระหว่างเวกเตอร์ Query $A = [1, 1]$ และเวกเตอร์ Document $B = [0, 2]$ ค่าความคล้ายคลึงมีค่าเท่ากับเท่าใด?",
    options: [
      "$\\text{Cosine Similarity} = \\frac{A \\cdot B}{\\|A\\| \\|B\\|} = \\frac{2}{\\sqrt{2} \\times 2} = \\frac{1}{\\sqrt{2}} \\approx 0.707$",
      "$\\text{Cosine Similarity} = 1.0$",
      "$\\text{Cosine Similarity} = 0.5$",
      "$\\text{Cosine Similarity} = 0.0$"
    ],
    answer: 0,
    explanation: "Dot product: $A \\cdot B = (1 \\times 0) + (1 \\times 2) = 2$ \nMagnitude: $\\|A\\| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$, $\\|B\\| = \\sqrt{0^2 + 2^2} = 2$ \n$\\text{Cosine Similarity} = \\frac{2}{2\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707$"
  },
  {
    id: "m_q18",
    question: "เทคนิค 'HyDE' (Hypothetical Document Embeddings) ใน Query Transformation ทำงานอย่างไร?",
    options: [
      "ใช้ LLM สร้างคำตอบสมมติ (Hypothetical Answer) ขึ้นมาก่อน แล้วนำคำตอบนั้นไปสร้าง Embedding เพื่อค้นหาเอกสารที่มีลักษณะคล้ายคำตอบใน Vector DB",
      "ทำการแปลภาษา Query เป็นภาษาละตินก่อนค้นหา",
      "ลบคำถามของผู้ใช้ทิ้งแล้วสุ่ม Chunk ขึ้นมา 3 ชิ้น",
      "ทำการ Train เวกเตอร์ใหม่ทุกครั้งที่ผู้ใช้ถาม"
    ],
    answer: 0,
    explanation: "HyDE (Hypothetical Document Embeddings) แก้ปัญหาความแตกต่างของรูปแบบข้อความระหว่างคำถามสั้นๆ (Query Space) กับเอกสารคำตอบขนาดยาว (Document Space) โดยให้ LLM เขียนคำตอบสมมติขึ้นมาก่อน แล้วนำเวกเตอร์ของคำตอบสมมตินั้นไปค้นหาเอกสารจริงที่อยู่ในเวกเตอร์สเปซของคำตอบเหมือนกัน"
  },
  {
    id: "m_q19",
    question: "ค่า Discounted Cumulative Gain (DCG@3) ของรายการค้นหาที่มีคะแนนความเกี่ยวข้อง $rel = [3, 2, 0]$ ในอันดับที่ 1, 2, 3 มีค่าเท่ากับเท่าใด? (กำหนด $\\text{DCG@k} = \\sum_{i=1}^k \\frac{2^{rel_i} - 1}{\\log_2(i+1)}$)",
    options: [
      "$\\text{DCG@3} = \\frac{2^3-1}{\\log_2(2)} + \\frac{2^2-1}{\\log_2(3)} + \\frac{2^0-1}{\\log_2(4)} = \\frac{7}{1} + \\frac{3}{1.585} + 0 \\approx 7 + 1.893 = 8.893$",
      "$\\text{DCG@3} = 3 + 2 + 0 = 5.0$",
      "$\\text{DCG@3} = \\frac{7+3+0}{3} = 3.333$",
      "$\\text{DCG@3} = 1.0$"
    ],
    answer: 0,
    explanation: "อันดับ 1 ($i=1, rel=3$): $\\frac{2^3 - 1}{\\log_2(2)} = \\frac{7}{1} = 7$ \nอันดับ 2 ($i=2, rel=2$): $\\frac{2^2 - 1}{\\log_2(3)} = \\frac{3}{1.585} \\approx 1.893$ \nอันดับ 3 ($i=3, rel=0$): $\\frac{2^0 - 1}{\\log_2(4)} = \\frac{0}{2} = 0$ \nรวม $\\text{DCG@3} = 7 + 1.893 + 0 = 8.893$"
  },
  {
    id: "m_q20",
    question: "หากพบปัญหา 'Lost in the Middle' ในระหว่างการส่ง Retrieved Chunks ให้กับ LLM หมายถึงปัญหาใดและมีแนวทางแก้ไขอย่างไร?",
    options: [
      "LLM มักให้ความสำคัญและจดจำข้อมูลที่อยู่ตอนต้นและตอนท้ายของ Prompt ได้ดี แต่ละเลยข้อมูลสำคัญที่อยู่ตรงกลาง $\\to$ แก้ไขโดยจัดเรียง Chunk ที่สำคัญที่สุดไว้ที่บนสุดและล่างสุดของ Prompt Context",
      "ระบบ Vector Database สูญหายระหว่างการค้นหา $\\to$ แก้ไขโดย Re-install ซอฟต์แวร์",
      "Token ถูกตัดทิ้งเนื่องจาก RAM เต็ม $\\to$ แก้ไขโดยการเปลี่ยน CPU",
      "คำตอบของ LLM สั้นเกินไป $\\to$ แก้ไขโดยการเพิ่ม Max Tokens"
    ],
    answer: 0,
    explanation: "งานวิจัยพบว่า LLM มีแนวโน้มที่จะดึงข้อมูลจากจุดเริ่มต้นและจุดสิ้นสุดของ Context Window ได้แม่นยำที่สุด แต่ประสิทธิภาพจะลดลงอย่างมีนัยสำคัญสำหรับข้อมูลที่อยู่กึ่งกลาง (Lost in the Middle) แนวทางแก้ไขคือการจัดลำดับ Chunk ใหม่ โดยวางเอกสารที่มีคะแนน Relevance สูงสุดไว้ที่ตำแหน่งแรกสุดและตำแหน่งท้ายสุดของ Prompt"
  }
];

// =============================================================================
// QUIZ CONTROLLER & UI RENDERER
// =============================================================================

class QuizController {
  constructor(containerId, questions, title = "Chapter Quiz") {
    this.container = document.getElementById(containerId);
    this.questions = questions;
    this.title = title;
    this.userAnswers = {};
    this.submitted = false;
  }

  render() {
    if (!this.container) return;

    let html = `
      <div class="quiz-container">
        <div class="quiz-header">
          <div>
            <div class="editorial-tag"><span class="dot"></span> PRACTICE & ASSESSMENT</div>
            <h3 class="quiz-title">${this.title}</h3>
          </div>
          <div class="quiz-progress-pill" id="${this.container.id}-score-pill">
            จำนวน ${this.questions.length} ข้อ
          </div>
        </div>

        <div class="quiz-questions-list">
          ${this.questions.map((q, idx) => `
            <div class="quiz-card" id="${this.container.id}_q_${idx}">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                <span class="card-num-pill">ข้อที่ 0${idx + 1} / 0${this.questions.length}</span>
              </div>
              <div class="question-text">${q.question}</div>
              
              <div class="options-list">
                ${q.options.map((opt, optIdx) => `
                  <div class="option-item" data-q="${idx}" data-opt="${optIdx}" onclick="QuizApp.selectOption('${this.container.id}', ${idx}, ${optIdx})">
                    <span class="option-marker">${String.fromCharCode(65 + optIdx)}</span>
                    <span>${opt}</span>
                  </div>
                `).join('')}
              </div>

              <div class="explanation-box" id="${this.container.id}_exp_${idx}">
                <div style="font-family: var(--font-tech); font-weight: 700; color: var(--accent-blue); margin-bottom: 0.35rem;">
                  💡 คำอธิบายและเฉลยละเอียด:
                </div>
                <div>${q.explanation}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-light); flex-wrap: wrap; gap: 1rem;">
          <button class="action-pill-btn primary" id="${this.container.id}-submit-btn" onclick="QuizApp.submitQuiz('${this.container.id}')">
            ตรวจคำตอบและดูเฉลยละเอียด ↗
          </button>
          <button class="action-pill-btn" onclick="QuizApp.resetQuiz('${this.container.id}')">
            ทำใหม่อีกครั้ง (Reset)
          </button>
        </div>
      </div>
    `;

    this.container.innerHTML = html;
  }
}

const QuizApp = {
  instances: {},

  init() {
    // Mount chapter quizzes
    this.instances['quiz-ch1-container'] = new QuizController('quiz-ch1-container', QuizBank.ch1, 'แบบทดสอบบทที่ 1: LLM Foundations');
    this.instances['quiz-ch2-container'] = new QuizController('quiz-ch2-container', QuizBank.ch2, 'แบบทดสอบบทที่ 2: Data Processing for LLMs');
    this.instances['quiz-ch3-container'] = new QuizController('quiz-ch3-container', QuizBank.ch3, 'แบบทดสอบบทที่ 3: Attention Mechanism & Transformer');
    this.instances['quiz-ch4-container'] = new QuizController('quiz-ch4-container', QuizBank.ch4, 'แบบทดสอบบทที่ 4: RAG System Development I');
    this.instances['quiz-ch5-container'] = new QuizController('quiz-ch5-container', QuizBank.ch5, 'แบบทดสอบบทที่ 5: RAG Diagnostics & Scenarios');
    this.instances['mock-exam-container'] = new QuizController('mock-exam-container', MockExamQuestions, 'ชุดข้อสอบจำลองกลางภาคเสมือนจริง (Full Mock Midterm Exam - 20 ข้อ)');

    Object.values(this.instances).forEach(inst => inst.render());
  },

  selectOption(containerId, qIdx, optIdx) {
    const inst = this.instances[containerId];
    if (!inst || inst.submitted) return;

    inst.userAnswers[qIdx] = optIdx;

    // Update UI highlights
    const qCard = document.getElementById(`${containerId}_q_${qIdx}`);
    if (qCard) {
      const options = qCard.querySelectorAll('.option-item');
      options.forEach((opt, idx) => {
        if (idx === optIdx) {
          opt.classList.add('selected');
        } else {
          opt.classList.remove('selected');
        }
      });
    }
  },

  submitQuiz(containerId) {
    const inst = this.instances[containerId];
    if (!inst) return;

    inst.submitted = true;
    let score = 0;

    inst.questions.forEach((q, idx) => {
      const userAns = inst.userAnswers[idx];
      const isCorrect = userAns === q.answer;
      if (isCorrect) score++;

      const qCard = document.getElementById(`${containerId}_q_${idx}`);
      if (qCard) {
        const options = qCard.querySelectorAll('.option-item');
        options.forEach((opt, optIdx) => {
          opt.classList.remove('selected');
          if (optIdx === q.answer) {
            opt.classList.add('correct');
          } else if (optIdx === userAns && !isCorrect) {
            opt.classList.add('incorrect');
          }
        });

        // Show Explanation
        const expBox = document.getElementById(`${containerId}_exp_${idx}`);
        if (expBox) expBox.classList.add('show');
      }
    });

    // Update Score Pill
    const pill = document.getElementById(`${containerId}-score-pill`);
    if (pill) {
      const pct = ((score / inst.questions.length) * 100).toFixed(0);
      pill.innerHTML = `คะแนนของคุณ: <strong>${score} / ${inst.questions.length}</strong> (${pct}%)`;
      pill.style.background = score >= inst.questions.length * 0.7 ? 'var(--accent-emerald-light)' : 'var(--accent-amber-light)';
      pill.style.color = score >= inst.questions.length * 0.7 ? 'var(--accent-emerald)' : 'var(--accent-amber)';
      pill.style.borderColor = score >= inst.questions.length * 0.7 ? 'var(--accent-emerald-border)' : '#fde68a';
    }
  },

  resetQuiz(containerId) {
    const inst = this.instances[containerId];
    if (!inst) return;
    inst.userAnswers = {};
    inst.submitted = false;
    inst.render();
  }
};

window.QuizBank = QuizBank;
window.MockExamQuestions = MockExamQuestions;
window.QuizApp = QuizApp;

document.addEventListener("DOMContentLoaded", () => {
  QuizApp.init();
});
