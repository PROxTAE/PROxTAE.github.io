/**
 * ADVANCED ML & LLM MIDTERM PREP - INTERACTIVE SIMULATORS & CALCULATORS
 * Provides real-time interactive calculations and visualizations for exam prep.
 */

// =============================================================================
// 1. INTERACTIVE SELF-ATTENTION & MULTI-HEAD ATTENTION SIMULATOR
// =============================================================================

const SelfAttentionSim = {
  tokens: ["The", "cat", "sat", "hungry"],
  d_k: 4,
  isMasked: false,

  // Sample pre-computed deterministic embeddings for clean reproducible learning
  embeddings: {
    "The":    [0.2, -0.1, 0.5, 0.3],
    "cat":    [0.8, 0.4, -0.2, 0.6],
    "sat":    [0.1, 0.7, 0.3, -0.4],
    "hungry": [0.7, 0.2, -0.5, 0.9],
    "dog":    [0.75, 0.35, -0.1, 0.55],
    "bites":  [0.3, 0.8, -0.2, 0.4],
    "person": [0.4, 0.2, 0.6, 0.1],
    "AI":     [0.9, 0.8, 0.4, 0.7],
    "models": [0.5, 0.6, 0.3, 0.4]
  },

  // Weight Matrices (Linear projections)
  W_Q: [
    [0.4, 0.1, -0.2, 0.3],
    [-0.1, 0.5, 0.2, 0.1],
    [0.3, -0.3, 0.6, 0.2],
    [0.2, 0.4, 0.1, 0.5]
  ],
  W_K: [
    [0.3, -0.2, 0.4, 0.1],
    [0.2, 0.6, -0.1, 0.3],
    [-0.3, 0.1, 0.5, 0.2],
    [0.1, 0.4, 0.2, 0.6]
  ],
  W_V: [
    [0.5, 0.2, 0.1, -0.1],
    [0.1, 0.4, 0.3, 0.2],
    [0.2, -0.1, 0.6, 0.4],
    [-0.2, 0.3, 0.2, 0.5]
  ],

  init() {
    this.bindEvents();
    this.render();
  },

  bindEvents() {
    const input = document.getElementById("att-sentence-input");
    const presetSelect = document.getElementById("att-preset-select");
    const maskToggle = document.getElementById("att-mask-toggle");

    if (presetSelect) {
      presetSelect.addEventListener("change", (e) => {
        if (input) input.value = e.target.value;
        this.updateTokens(e.target.value);
      });
    }

    if (input) {
      input.addEventListener("input", (e) => {
        this.updateTokens(e.target.value);
      });
    }

    if (maskToggle) {
      maskToggle.addEventListener("change", (e) => {
        this.isMasked = e.target.checked;
        this.render();
      });
    }
  },

  updateTokens(text) {
    const words = text.trim().split(/\s+/).filter(w => w.length > 0);
    if (words.length > 0) {
      this.tokens = words.slice(0, 5); // Limit to 5 for optimal clean visual layout
      this.render();
    }
  },

  getEmbedding(word) {
    if (this.embeddings[word]) return this.embeddings[word];
    // Deterministic pseudo-embedding for any new word
    let hash = 0;
    for (let i = 0; i < word.length; i++) hash = (hash << 5) - hash + word.charCodeAt(i);
    const v1 = ((hash % 100) / 100).toFixed(2);
    const v2 = (((hash >> 2) % 100) / 100).toFixed(2);
    const v3 = (((hash >> 4) % 100) / 100).toFixed(2);
    const v4 = (((hash >> 6) % 100) / 100).toFixed(2);
    return [parseFloat(v1), parseFloat(v2), parseFloat(v3), parseFloat(v4)];
  },

  matmul(vec, mat) {
    const res = [];
    for (let j = 0; j < mat[0].length; j++) {
      let sum = 0;
      for (let i = 0; i < vec.length; i++) {
        sum += vec[i] * mat[i][j];
      }
      res.push(sum);
    }
    return res;
  },

  dotProduct(vecA, vecB) {
    let sum = 0;
    for (let i = 0; i < vecA.length; i++) {
      sum += vecA[i] * vecB[i];
    }
    return sum;
  },

  softmax(arr) {
    // Exclude -Infinity
    const valid = arr.filter(v => v !== -Infinity);
    const max = valid.length > 0 ? Math.max(...valid) : 0;
    const exp = arr.map(v => (v === -Infinity ? 0 : Math.exp(v - max)));
    const sum = exp.reduce((a, b) => a + b, 0);
    return exp.map(v => (sum === 0 ? 0 : v / sum));
  },

  render() {
    const n = this.tokens.length;
    const Q = [];
    const K = [];
    const V = [];

    this.tokens.forEach(tok => {
      const emb = this.getEmbedding(tok);
      Q.push(this.matmul(emb, this.W_Q));
      K.push(this.matmul(emb, this.W_K));
      V.push(this.matmul(emb, this.W_V));
    });

    // Compute Raw Dot Products (Q x K^T)
    const rawScores = [];
    const scaledScores = [];
    const scaleFactor = Math.sqrt(this.d_k);

    for (let i = 0; i < n; i++) {
      const rowRaw = [];
      const rowScaled = [];
      for (let j = 0; j < n; j++) {
        if (this.isMasked && j > i) {
          rowRaw.push(-Infinity);
          rowScaled.push(-Infinity);
        } else {
          const score = this.dotProduct(Q[i], K[j]);
          rowRaw.push(score);
          rowScaled.push(score / scaleFactor);
        }
      }
      rawScores.push(rowRaw);
      scaledScores.push(rowScaled);
    }

    // Softmax Weights
    const attentionWeights = scaledScores.map(row => this.softmax(row));

    // Final Context Output Matrix = AttentionWeights x V
    const outputMatrix = [];
    for (let i = 0; i < n; i++) {
      const outVec = [0, 0, 0, 0];
      for (let j = 0; j < n; j++) {
        const weight = attentionWeights[i][j];
        for (let d = 0; d < this.d_k; d++) {
          outVec[d] += weight * V[j][d];
        }
      }
      outputMatrix.push(outVec);
    }

    // Render HTML Output
    const target = document.getElementById("attention-matrix-display");
    if (!target) return;

    let html = `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
          <span style="font-family: var(--font-tech); font-weight: 700; font-size: 0.9rem;">
            Step 1-3: Attention Weights Heatmap [Softmax(Q·Kᵀ / √${this.d_k})]
          </span>
          <span class="card-num-pill" style="font-size: 0.75rem;">Scale Factor √dₖ = ${scaleFactor.toFixed(2)}</span>
        </div>

        <!-- Heatmap Table -->
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-family: var(--font-mono); font-size: 0.85rem; text-align: center;">
            <thead>
              <tr style="border-bottom: 2px solid var(--border-medium);">
                <th style="padding: 8px; text-align: left; font-family: var(--font-tech);">Query (Q) \\ Key (K)</th>
                ${this.tokens.map(t => `<th style="padding: 8px; font-family: var(--font-tech); color: var(--text-primary); font-weight: 700;">${t}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${this.tokens.map((qTok, i) => `
                <tr style="border-bottom: 1px solid var(--border-light);">
                  <td style="padding: 10px 8px; text-align: left; font-family: var(--font-tech); font-weight: 700; color: var(--text-primary); background: var(--bg-tertiary);">${qTok}</td>
                  ${attentionWeights[i].map((w, j) => {
                    const isM = this.isMasked && j > i;
                    const pct = (w * 100).toFixed(1);
                    const bgAlpha = isM ? 0.05 : (w * 0.75 + 0.1).toFixed(2);
                    const bgColor = isM ? 'rgba(0,0,0,0.03)' : `rgba(37, 99, 235, ${bgAlpha})`;
                    const textColor = isM ? 'var(--text-light)' : (w > 0.4 ? '#ffffff' : 'var(--text-primary)');
                    return `
                      <td style="padding: 10px 6px; background: ${bgColor}; color: ${textColor}; border-radius: 4px; font-weight: 600;" title="Raw: ${scaledScores[i][j] === -Infinity ? '-inf' : scaledScores[i][j].toFixed(2)}">
                        ${isM ? '<span style="font-size: 0.75rem; color: var(--text-light);">Masked (-∞)</span>' : `${pct}%`}
                      </td>
                    `;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Output Vectors Table -->
        <div style="padding-top: 1rem; border-top: 1px solid var(--border-light);">
          <div style="font-family: var(--font-tech); font-weight: 700; font-size: 0.9rem; margin-bottom: 0.75rem;">
            Step 4: Resulting Contextual Output Vectors (AttentionWeights × V)
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem;">
            ${this.tokens.map((tok, i) => `
              <div style="background: var(--bg-primary); border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 0.75rem 1rem;">
                <div style="font-family: var(--font-tech); font-weight: 700; font-size: 0.85rem; color: var(--text-primary); margin-bottom: 0.35rem;">
                  Token "${tok}" Context:
                </div>
                <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary);">
                  [${outputMatrix[i].map(v => v.toFixed(3)).join(', ')}]
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    target.innerHTML = html;
  }
};

// =============================================================================
// 2. TOKENIZER, CONTEXT & API COST CALCULATOR SIMULATOR
// =============================================================================

const TokenizerSim = {
  // Approximate BPE subword splitting rules for demonstration
  init() {
    this.bindEvents();
    this.calculate();
  },

  bindEvents() {
    const textarea = document.getElementById("token-sim-input");
    const modelSelect = document.getElementById("token-model-select");

    if (textarea) textarea.addEventListener("input", () => this.calculate());
    if (modelSelect) modelSelect.addEventListener("change", () => this.calculate());
  },

  tokenizeApprox(text) {
    if (!text) return [];
    const tokens = [];
    // Regex matching Thai clusters, English words, punctuation, spaces
    const regex = /[\u0E00-\u0E7F]{1,3}|[a-zA-Z]+|[0-9]+|\s+|[^\s\w\u0E00-\u0E7F]/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      tokens.push(match[0]);
    }
    return tokens;
  },

  calculate() {
    const input = document.getElementById("token-sim-input");
    const text = input ? input.value : "";
    const tokens = this.tokenizeApprox(text);
    const tokenCount = tokens.length;
    const charCount = text.length;
    const ratio = charCount > 0 ? (tokenCount / charCount).toFixed(2) : "0.00";

    // Update Counter Badges
    const tokDisplay = document.getElementById("token-count-val");
    const charDisplay = document.getElementById("char-count-val");
    const ratioDisplay = document.getElementById("token-ratio-val");

    if (tokDisplay) tokDisplay.textContent = tokenCount.toLocaleString();
    if (charDisplay) charDisplay.textContent = charCount.toLocaleString();
    if (ratioDisplay) ratioDisplay.textContent = `${ratio} Tok/Char`;

    // Pricing estimation (Model price per 1M tokens)
    const modelSelect = document.getElementById("token-model-select");
    const modelRate = modelSelect ? parseFloat(modelSelect.value) : 2.50; // default GPT-4o input rate
    const costUSD = (tokenCount / 1000000) * modelRate;
    const costTHB = costUSD * 36.5;

    const costDisplay = document.getElementById("token-cost-usd");
    const costTHBDisplay = document.getElementById("token-cost-thb");
    if (costDisplay) costDisplay.textContent = `$${costUSD.toFixed(6)}`;
    if (costTHBDisplay) costTHBDisplay.textContent = `≈ ฿${costTHB.toFixed(4)}`;

    // Context Window Progress (Based on 128k context)
    const ctxBar = document.getElementById("context-bar-fill");
    const ctxText = document.getElementById("context-pct-text");
    const pct = Math.min(100, (tokenCount / 128000) * 100).toFixed(2);
    if (ctxBar) ctxBar.style.width = `${Math.max(1, pct)}%`;
    if (ctxText) ctxText.textContent = `${pct}% of 128K context`;

    // Visual Token Pills Breakdown
    const pillContainer = document.getElementById("token-pills-container");
    if (pillContainer) {
      if (tokens.length === 0) {
        pillContainer.innerHTML = '<span style="color: var(--text-light); font-size: 0.85rem;">พิมพ์ข้อความด้านบนเพื่อดูการแยก Subword Tokens</span>';
      } else {
        const colors = [
          '#dbeafe', '#e0e7ff', '#fce7f3', '#dcfce7', '#fef9c3', '#ffedd5', '#f3e8ff'
        ];
        pillContainer.innerHTML = tokens.map((tok, idx) => {
          const bg = colors[idx % colors.length];
          const displayTok = tok === " " ? "␣" : (tok === "\n" ? "↵" : tok);
          return `<span style="display: inline-block; padding: 2px 7px; margin: 3px; background: ${bg}; color: #1e293b; border-radius: 4px; font-family: var(--font-mono); font-size: 0.825rem; font-weight: 500; border: 1px solid rgba(0,0,0,0.06);">${displayTok}</span>`;
        }).join('');
      }
    }
  }
};

// =============================================================================
// 3. CHUNKING & SLIDING WINDOW SIMULATOR
// =============================================================================

const ChunkingSim = {
  sampleText: `บริษัท เอไอ๊ เอไอ จำกัด ให้บริการพัฒนา AI Search, Web Application และ Local LLM สำหรับองค์กรขนาดใหญ่ ระบบสามารถค้นหาข้อมูลจากเอกสาร PDF, เว็บไซต์ และฐานข้อมูลได้อย่างรวดเร็ว แม่นยำ พร้อมทั้งสร้าง Knowledge Base เพื่อช่วยตอบคำถามและสนับสนุนการตัดสินใจเชิงกลยุทธ์ AI Search ใช้เทคนิค Retrieval-Augmented Generation (RAG) เพื่อค้นหาข้อมูลที่เกี่ยวข้องก่อนส่งให้ Large Language Model ประมวลผลสร้างคำตอบ ช่วยลดปัญหา Hallucination และเพิ่มความน่าเชื่อถือ`,

  init() {
    this.bindEvents();
    this.render();
  },

  bindEvents() {
    const sizeSlider = document.getElementById("chunk-size-slider");
    const overlapSlider = document.getElementById("chunk-overlap-slider");

    if (sizeSlider) {
      sizeSlider.addEventListener("input", (e) => {
        document.getElementById("chunk-size-val").textContent = `${e.target.value} ตัวอักษร`;
        this.render();
      });
    }

    if (overlapSlider) {
      overlapSlider.addEventListener("input", (e) => {
        document.getElementById("chunk-overlap-val").textContent = `${e.target.value}% Overlap`;
        this.render();
      });
    }
  },

  render() {
    const sizeSlider = document.getElementById("chunk-size-slider");
    const overlapSlider = document.getElementById("chunk-overlap-slider");

    const chunkSize = sizeSlider ? parseInt(sizeSlider.value) : 100;
    const overlapPct = overlapSlider ? parseInt(overlapSlider.value) : 20;
    const overlapChars = Math.floor(chunkSize * (overlapPct / 100));
    const step = Math.max(1, chunkSize - overlapChars);

    const chunks = [];
    const text = this.sampleText;

    for (let start = 0; start < text.length; start += step) {
      const chunkText = text.slice(start, start + chunkSize);
      const overlapStart = start > 0 ? text.slice(start, Math.min(start + overlapChars, text.length)) : "";
      const uniquePart = start > 0 ? text.slice(start + overlapChars, start + chunkSize) : chunkText;

      chunks.push({
        index: chunks.length + 1,
        start,
        end: Math.min(start + chunkSize, text.length),
        text: chunkText,
        overlapPrefix: overlapStart,
        uniqueBody: uniquePart
      });

      if (start + chunkSize >= text.length) break;
    }

    // Update metrics
    const countDisplay = document.getElementById("chunk-count-val");
    const stepDisplay = document.getElementById("chunk-step-val");
    if (countDisplay) countDisplay.textContent = `${chunks.length} Chunks`;
    if (stepDisplay) stepDisplay.textContent = `Step = ${step} chars`;

    // Render Chunks HTML
    const container = document.getElementById("chunks-output-flow");
    if (!container) return;

    container.innerHTML = chunks.map((c) => `
      <div class="chunk-bubble">
        <div class="chunk-bubble-header">
          <span style="font-weight: 700; color: var(--text-primary);">CHUNK 0${c.index}</span>
          <span>Index: [${c.start} : ${c.end}] • Length: ${c.text.length} chars</span>
        </div>
        <div style="font-size: 0.925rem; line-height: 1.6; color: var(--text-secondary);">
          ${c.overlapPrefix ? `<span class="chunk-overlap-highlight" title="Overlapping from previous chunk">${c.overlapPrefix}</span>` : ''}${c.uniqueBody}
        </div>
      </div>
    `).join('');
  }
};

// =============================================================================
// 4. END-TO-END RAG & HYBRID SEARCH PIPELINE SIMULATOR
// =============================================================================

const RAGPipelineSim = {
  kb: [
    {
      id: 1,
      title: "ระเบียบการลาและสวัสดิการ 2567.pdf",
      category: "HR",
      year: 2567,
      text: "พนักงานมีสิทธิ์ลาพักร้อนปีละ 10 วันทำการ เมื่อทำงานครบ 1 ปี และได้รับค่ารักษาพยาบาล 15,000 บาทต่อปี",
      denseScore: 0.72,
      bm25Score: 0.45
    },
    {
      id: 2,
      title: "คู่มือความปลอดภัยและการใช้ AI ในองค์กร.pdf",
      category: "IT / AI",
      year: 2569,
      text: "การใช้งาน Generative AI ต้องผ่านการอนุมัติ ห้ามนำข้อมูลความลับหรือ Source Code ของลูกค้าส่งเข้าระบบ Public LLM เด็ดขาด",
      denseScore: 0.91,
      bm25Score: 0.88
    },
    {
      id: 3,
      title: "ประกาศมาตรฐานระบบ RAG & AI Search.pdf",
      category: "Engineering",
      year: 2569,
      text: "ระบบ RAG สำหรับค้นหาเอกสารภายในองค์กรต้องใช้ Hybrid Search (BM25 + Dense) ผสานด้วย RRF k=60 และผ่าน Cross-Encoder Re-ranker เสมอ",
      denseScore: 0.89,
      bm25Score: 0.95
    },
    {
      id: 4,
      title: "รายงานผลประกอบการประจำปี 2568.pdf",
      category: "Finance",
      year: 2568,
      text: "บริษัทตั้งเป้าหมายให้อัตรากำไรสุทธิไม่น้อยกว่าร้อยละ 8 ในปี 2569 โดยขยายการลงทุนในโครงสร้างพื้นฐาน AI และ Cloud",
      denseScore: 0.65,
      bm25Score: 0.30
    }
  ],

  init() {
    this.bindEvents();
    this.runSearch();
  },

  bindEvents() {
    const querySelect = document.getElementById("rag-query-select");
    const modeSelect = document.getElementById("rag-mode-select");
    const runBtn = document.getElementById("rag-run-btn");

    if (runBtn) runBtn.addEventListener("click", () => this.runSearch());
    if (querySelect) querySelect.addEventListener("change", () => this.runSearch());
    if (modeSelect) modeSelect.addEventListener("change", () => this.runSearch());
  },

  runSearch() {
    const querySelect = document.getElementById("rag-query-select");
    const modeSelect = document.getElementById("rag-mode-select");

    const query = querySelect ? querySelect.value : "ข้อกำหนดความปลอดภัยการใช้ AI ในองค์กรมีอะไรบ้าง";
    const mode = modeSelect ? modeSelect.value : "hybrid_rerank";

    // Compute Ranking based on mode
    let scoredDocs = this.kb.map(doc => {
      let finalScore = 0;
      let breakdown = "";

      if (mode === "dense") {
        finalScore = doc.denseScore;
        breakdown = `Cosine Sim: ${doc.denseScore.toFixed(2)}`;
      } else if (mode === "bm25") {
        finalScore = doc.bm25Score;
        breakdown = `BM25 TF-IDF: ${doc.bm25Score.toFixed(2)}`;
      } else if (mode === "hybrid") {
        // Reciprocal Rank Fusion RRF = 1/(60 + r_dense) + 1/(60 + r_bm25)
        const r_dense = doc.denseScore > 0.8 ? 1 : (doc.denseScore > 0.7 ? 2 : 3);
        const r_bm25 = doc.bm25Score > 0.8 ? 1 : (doc.bm25Score > 0.4 ? 2 : 3);
        finalScore = (1 / (60 + r_dense)) + (1 / (60 + r_bm25));
        breakdown = `RRF (k=60): ${finalScore.toFixed(5)}`;
      } else if (mode === "hybrid_rerank") {
        // Boost most relevant cross-encoder score
        finalScore = doc.denseScore * 0.5 + doc.bm25Score * 0.5 + (doc.id === 2 || doc.id === 3 ? 0.3 : 0);
        breakdown = `Cross-Encoder: ${(finalScore).toFixed(3)}`;
      }

      return { ...doc, score: finalScore, breakdown };
    });

    // Sort descending
    scoredDocs.sort((a, b) => b.score - a.score);
    const topChunks = scoredDocs.slice(0, 2);

    // Render retrieved chunks
    const chunksTarget = document.getElementById("rag-retrieved-chunks");
    if (chunksTarget) {
      chunksTarget.innerHTML = topChunks.map((c, idx) => `
        <div style="background: var(--bg-primary); border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 0.75rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
            <span style="font-family: var(--font-tech); font-weight: 700; font-size: 0.85rem; color: var(--accent-blue);">[${idx + 1}] ${c.title}</span>
            <span class="card-num-pill" style="font-size: 0.75rem;">${c.breakdown}</span>
          </div>
          <div style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5;">"${c.text}"</div>
        </div>
      `).join('');
    }

    // Render Grounded LLM Response with Citations
    const answerTarget = document.getElementById("rag-generated-answer");
    if (answerTarget) {
      let answerText = "";
      if (query.includes("ความปลอดภัย") || query.includes("AI")) {
        answerText = `ตามนโยบายขององค์กร การใช้งาน Generative AI มีข้อกำหนดสำคัญดังนี้:\n1. ต้องได้รับการอนุมัติอย่างเป็นทางการก่อนนำมาประยุกต์ใช้งาน <span style="background: #e0e7ff; color: #3730a3; padding: 2px 6px; border-radius: 4px; font-weight: 700; font-family: var(--font-tech);">[1]</span>\n2. ห้ามส่งข้อมูลที่เป็นความลับทางธุรกิจหรือ Source Code ของลูกค้าเข้าสู่ระบบ Public LLM โดยเด็ดขาด <span style="background: #e0e7ff; color: #3730a3; padding: 2px 6px; border-radius: 4px; font-weight: 700; font-family: var(--font-tech);">[1]</span>`;
      } else if (query.includes("RAG") || query.includes("ค้นหา")) {
        answerText = `ระบบ RAG สำหรับค้นหาเอกสารภายในองค์กรมีมาตรฐานกำหนดให้ใช้การค้นหาแบบ Hybrid Search (ผสาน Dense Vector + BM25 ด้วย RRF k=60) และต้องผ่านการ Re-ranking ด้วย Cross-Encoder เสมอเพื่อความแม่นยำสูงสุด <span style="background: #e0e7ff; color: #3730a3; padding: 2px 6px; border-radius: 4px; font-weight: 700; font-family: var(--font-tech);">[1]</span>`;
      } else {
        answerText = `พนักงานมีสิทธิ์ลาพักร้อนปีละ 10 วันทำการหลังจากทำงานครบ 1 ปี และได้รับสวัสดิการค่ารักษาพยาบาล 15,000 บาทต่อปี <span style="background: #e0e7ff; color: #3730a3; padding: 2px 6px; border-radius: 4px; font-weight: 700; font-family: var(--font-tech);">[1]</span>`;
      }

      answerTarget.innerHTML = `
        <div style="background: var(--bg-secondary); border: 1px solid var(--accent-emerald-border); border-left: 4px solid var(--accent-emerald); border-radius: var(--radius-md); padding: 1.25rem; font-size: 0.925rem; line-height: 1.7; color: var(--text-primary); white-space: pre-line;">
          ${answerText}
        </div>
      `;
    }
  }
};

// =============================================================================
// 5. RETRIEVAL EVALUATION METRIC CALCULATOR (MRR, nDCG, Hit@k)
// =============================================================================

const MetricCalcSim = {
  // 3 sample test queries with their ground truth target rank
  queries: [
    { id: 1, query: "Q1: สิทธิ์การลาพักร้อน", rank: 1, rel: 3 },
    { id: 2, query: "Q2: ความปลอดภัยการใช้ AI", rank: 2, rel: 3 },
    { id: 3, query: "Q3: มาตรฐาน Hybrid Search", rank: 4, rel: 2 }
  ],

  init() {
    this.bindEvents();
    this.calculate();
  },

  bindEvents() {
    const kSelect = document.getElementById("metric-k-select");
    if (kSelect) kSelect.addEventListener("change", () => this.calculate());
  },

  updateRank(queryIndex, newRank) {
    this.queries[queryIndex].rank = parseInt(newRank);
    this.calculate();
  },

  calculate() {
    const kSelect = document.getElementById("metric-k-select");
    const k = kSelect ? parseInt(kSelect.value) : 3;

    // Calculate Hit@k
    const hits = this.queries.map(q => (q.rank <= k ? 1 : 0));
    const hitRate = (hits.reduce((a, b) => a + b, 0) / this.queries.length) * 100;

    // Calculate MRR (Mean Reciprocal Rank)
    const reciprocalRanks = this.queries.map(q => 1 / q.rank);
    const mrr = reciprocalRanks.reduce((a, b) => a + b, 0) / this.queries.length;

    // Calculate nDCG@k
    // DCG = sum( (2^rel - 1) / log2(i+1) )
    let totalNDCG = 0;
    this.queries.forEach(q => {
      let dcg = 0;
      if (q.rank <= k) {
        dcg = (Math.pow(2, q.rel) - 1) / Math.log2(q.rank + 1);
      }
      const idcg = (Math.pow(2, q.rel) - 1) / Math.log2(1 + 1); // ideal rank 1
      totalNDCG += idcg > 0 ? dcg / idcg : 0;
    });
    const avgNDCG = totalNDCG / this.queries.length;

    // Update UI Badges
    const hitDisplay = document.getElementById("hit-k-display");
    const mrrDisplay = document.getElementById("mrr-display");
    const ndcgDisplay = document.getElementById("ndcg-display");

    if (hitDisplay) hitDisplay.textContent = `${hitRate.toFixed(1)}%`;
    if (mrrDisplay) mrrDisplay.textContent = mrr.toFixed(3);
    if (ndcgDisplay) ndcgDisplay.textContent = avgNDCG.toFixed(3);

    // Render Query Rank Control Table
    const tableTarget = document.getElementById("metric-queries-table");
    if (tableTarget) {
      tableTarget.innerHTML = `
        <table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
          <thead>
            <tr style="border-bottom: 2px solid var(--border-medium); text-align: left; font-family: var(--font-tech);">
              <th style="padding: 8px;">คำถามทดสอบ (Query)</th>
              <th style="padding: 8px;">อันดับที่ค้นเจอ (Rank)</th>
              <th style="padding: 8px;">Hit@${k}</th>
              <th style="padding: 8px;">Reciprocal Rank (1/Rank)</th>
            </tr>
          </thead>
          <tbody>
            ${this.queries.map((q, idx) => `
              <tr style="border-bottom: 1px solid var(--border-light);">
                <td style="padding: 10px 8px; font-weight: 600;">${q.query}</td>
                <td style="padding: 10px 8px;">
                  <select onchange="MetricCalcSim.updateRank(${idx}, this.value)" style="padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-medium); font-family: var(--font-tech); font-weight: 700;">
                    ${[1, 2, 3, 4, 5, 8, 10, 15].map(r => `<option value="${r}" ${q.rank === r ? 'selected' : ''}>Rank #${r}</option>`).join('')}
                  </select>
                </td>
                <td style="padding: 10px 8px;">
                  <span class="card-num-pill" style="background: ${q.rank <= k ? 'var(--accent-emerald-light)' : 'var(--accent-rose-light)'}; color: ${q.rank <= k ? 'var(--accent-emerald)' : 'var(--accent-rose)'};">
                    ${q.rank <= k ? 'HIT (1)' : 'MISS (0)'}
                  </span>
                </td>
                <td style="padding: 10px 8px; font-family: var(--font-mono); font-weight: 600;">
                  1/${q.rank} = ${(1 / q.rank).toFixed(3)}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
  }
};

// =============================================================================
// GLOBAL EXPORTS & AUTO-INITIALIZATION
// =============================================================================

window.SelfAttentionSim = SelfAttentionSim;
window.TokenizerSim = TokenizerSim;
window.ChunkingSim = ChunkingSim;
window.RAGPipelineSim = RAGPipelineSim;
window.MetricCalcSim = MetricCalcSim;

document.addEventListener("DOMContentLoaded", () => {
  SelfAttentionSim.init();
  TokenizerSim.init();
  ChunkingSim.init();
  RAGPipelineSim.init();
  MetricCalcSim.init();
});
