import { useState, useEffect } from "react";

const weeks = [
  {
    id: 1,
    emoji: "🧱",
    title: "الأسبوع الأول",
    subtitle: "بناء الأساس",
    color: "#a78bfa",
    days: [
      { day: 1, title: "ما هو الـ Prompt Engineering؟", desc: "تعرّف على مفهوم هندسة الأوامر وأهميتها في عالم الذكاء الاصطناعي" },
      { day: 2, title: "كيف تفكر النماذج اللغوية؟", desc: "افهم كيف يعالج ChatGPT وكلود الأوامر ويولّد الردود" },
      { day: 3, title: "مكونات الـ Prompt المثالي", desc: "Context + Task + Format + Tone — الصيغة الذهبية لأي أمر" },
      { day: 4, title: "الوضوح والتحديد", desc: "تدرّب على تحويل الأوامر الغامضة إلى أوامر دقيقة وفعّالة" },
      { day: 5, title: "أوامر Zero-Shot", desc: "اطلب من الذكاء الاصطناعي مهام بدون أمثلة مسبقة" },
      { day: 6, title: "أوامر Few-Shot", desc: "قدّم أمثلة للنموذج لتحسين جودة المخرجات بشكل كبير" },
      { day: 7, title: "مراجعة + تحدي الأسبوع الأول", desc: "راجع ما تعلمته وأنجز تحدي: اكتب 5 أوامر احترافية من الصفر" },
    ]
  },
  {
    id: 2,
    emoji: "⚡",
    title: "الأسبوع الثاني",
    subtitle: "التقنيات المتقدمة",
    color: "#60a5fa",
    days: [
      { day: 8, title: "Chain of Thought Prompting", desc: "علّم النموذج التفكير خطوة بخطوة للحصول على نتائج أذكى" },
      { day: 9, title: "Role Prompting", desc: "اجعل الذكاء الاصطناعي يتبنى أدواراً محددة: خبير، معلم، محلل..." },
      { day: 10, title: "أوامر إنشاء المحتوى", desc: "أتقن كتابة أوامر للمقالات والمنشورات والمحتوى التسويقي" },
      { day: 11, title: "أوامر البرمجة والكود", desc: "استخدم الذكاء الاصطناعي لكتابة وشرح ومراجعة الكود البرمجي" },
      { day: 12, title: "أوامر التحليل والبيانات", desc: "استخرج رؤى وتحليلات من البيانات باستخدام أوامر احترافية" },
      { day: 13, title: "Iterative Prompting", desc: "تعلّم كيف تحسّن أوامرك تدريجياً حتى تصل للنتيجة المثالية" },
      { day: 14, title: "مراجعة + مشروع الأسبوع", desc: "أنشئ Prompt Template قابل لإعادة الاستخدام في مجال تختاره" },
    ]
  },
  {
    id: 3,
    emoji: "🚀",
    title: "الأسبوع الثالث",
    subtitle: "التطبيقات العملية",
    color: "#34d399",
    days: [
      { day: 15, title: "Prompt Engineering للأعمال", desc: "كيف تستخدم الأوامر في أتمتة المهام التجارية وتوفير الوقت" },
      { day: 16, title: "أوامر للتسويق والمبيعات", desc: "اكتب إعلانات، بريد إلكتروني، ومحتوى تسويقي باستخدام الذكاء الاصطناعي" },
      { day: 17, title: "أوامر خدمة العملاء", desc: "صمّم ردوداً احترافية وحلولاً لشكاوى العملاء تلقائياً" },
      { day: 18, title: "بناء نظام Prompts متكامل", desc: "صمّم مكتبة شخصية من الأوامر المنظمة لمختلف الاستخدامات" },
      { day: 19, title: "Prompt Chaining", desc: "ربط سلسلة من الأوامر لإنجاز مهام معقدة متعددة الخطوات" },
      { day: 20, title: "تحسين الإبداع بالأوامر", desc: "أوامر لكتابة القصص والسيناريوهات والأفكار الإبداعية" },
      { day: 21, title: "تقييم جودة المخرجات", desc: "تعلّم كيف تقيّم وتحسّن جودة ردود الذكاء الاصطناعي" },
    ]
  },
  {
    id: 4,
    emoji: "🏆",
    title: "الأسبوع الرابع",
    subtitle: "الاحتراف والتسييل",
    color: "#f59e0b",
    days: [
      { day: 22, title: "Prompt Engineering كمهنة", desc: "فرص العمل والدخل من الاحتراف في هندسة الأوامر" },
      { day: 23, title: "بناء أدوات Prompt مدفوعة", desc: "كيف تحوّل أوامرك إلى منتجات وأدوات تبيعها للآخرين" },
      { day: 24, title: "الـ Prompt للصور والفيديو", desc: "أتقن أوامر Midjourney وDALL-E وSora لإنشاء محتوى مرئي" },
      { day: 25, title: "أوامر GPTs المخصصة", desc: "صمّم GPT مخصص بشخصية ومعرفة محددة لمجالك" },
      { day: 26, title: "الأمان والأخلاقيات", desc: "حدود الذكاء الاصطناعي وكيف تتجنب الأوامر الضارة أو المضللة" },
      { day: 27, title: "أوامر البحث والتحليل", desc: "استخدم الذكاء الاصطناعي كأداة بحث متقدمة بأوامر احترافية" },
      { day: 28, title: "بناء Portfolio احترافي", desc: "اجمع أفضل أوامرك في معرض أعمال يمكن عرضه للعملاء" },
      { day: 29, title: "استراتيجية التعلم المستمر", desc: "كيف تواكب تطور الذكاء الاصطناعي وتحافظ على مهاراتك محدثة" },
      { day: 30, title: "🎓 يوم التخرج", desc: "مشروع ختامي: أنشئ نظام Prompt كامل لمشروع حقيقي وشاركه" },
    ]
  }
];

const LOGO_B64 = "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";

export default function App() {
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem("pe_completed");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [activeWeek, setActiveWeek] = useState(null);
  const [view, setView] = useState("home"); // home | week | cert
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    try { localStorage.setItem("pe_completed", JSON.stringify(completed)); } catch {}
  }, [completed]);

  const toggleDay = (dayNum) => {
    setCompleted(prev =>
      prev.includes(dayNum) ? prev.filter(d => d !== dayNum) : [...prev, dayNum]
    );
  };

  const totalDone = completed.length;
  const pct = Math.round((totalDone / 30) * 100);

  const weekDone = (wk) => wk.days.filter(d => completed.includes(d.day)).length;

  if (view === "week" && activeWeek !== null) {
    const wk = weeks[activeWeek];
    const done = weekDone(wk);
    return (
      <div style={{
        minHeight: "100vh", background: "linear-gradient(180deg, #0f0c29 0%, #1a1040 50%, #0f0c29 100%)",
        color: "#fff", fontFamily: "'Cairo', 'Segoe UI', sans-serif", direction: "rtl", padding: "0 0 80px"
      }}>
        {/* Header */}
        <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setView("home")} style={{
            background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 10,
            color: "#fff", padding: "8px 14px", cursor: "pointer", fontSize: 18
          }}>←</button>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{wk.emoji} {wk.title}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{wk.subtitle} · {done}/{wk.days.length} أيام</div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ margin: "16px 20px 24px" }}>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 999, height: 6, overflow: "hidden" }}>
            <div style={{
              width: `${(done / wk.days.length) * 100}%`, height: "100%",
              background: `linear-gradient(90deg, ${wk.color}, #fff)`,
              borderRadius: 999, transition: "width 0.4s ease"
            }} />
          </div>
        </div>

        {/* Days */}
        <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          {wk.days.map(d => {
            const isDone = completed.includes(d.day);
            return (
              <div key={d.day} onClick={() => toggleDay(d.day)} style={{
                background: isDone ? `${wk.color}22` : "rgba(255,255,255,0.05)",
                border: `1.5px solid ${isDone ? wk.color : "rgba(255,255,255,0.1)"}`,
                borderRadius: 16, padding: "16px 18px", cursor: "pointer",
                display: "flex", alignItems: "flex-start", gap: 14, transition: "all 0.2s"
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", flexShrink: 0, marginTop: 2,
                  background: isDone ? wk.color : "rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: isDone ? 16 : 13, fontWeight: 700, color: isDone ? "#fff" : "rgba(255,255,255,0.5)"
                }}>
                  {isDone ? "✓" : d.day}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4, color: isDone ? wk.color : "#fff" }}>
                    اليوم {d.day}: {d.title}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{d.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Certificate view
  if (view === "cert") {
    const today = new Date();
    const dateStr = today.toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
    return (
      <div style={{
        minHeight: "100vh", background: "linear-gradient(135deg, #0a0820 0%, #0f1640 50%, #0a0820 100%)",
        color: "#fff", fontFamily: "'Cairo', 'Segoe UI', sans-serif", direction: "rtl",
        display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 16px 60px"
      }}>
        <button onClick={() => setView("home")} style={{
          alignSelf: "flex-end", background: "rgba(255,255,255,0.1)", border: "none",
          borderRadius: 10, color: "#fff", padding: "8px 14px", cursor: "pointer", fontSize: 16, marginBottom: 24
        }}>← رجوع</button>

        {/* Certificate Card */}
        <div style={{
          width: "100%", maxWidth: 480,
          background: "linear-gradient(145deg, #0d1b4b 0%, #132060 50%, #0d1b4b 100%)",
          border: "2px solid #3b6fd4",
          borderRadius: 24, padding: "32px 24px 28px", position: "relative", overflow: "hidden",
          boxShadow: "0 0 60px rgba(59,111,212,0.4), 0 0 120px rgba(96,165,250,0.15)"
        }}>
          {/* Corner ornaments */}
          {[{top:0,right:0,tr:"0 20px 0 0"},{top:0,left:0,tr:"20px 0 0 0"},{bottom:0,right:0,tr:"0 0 0 20px"},{bottom:0,left:0,tr:"0 0 20px 0"}].map((pos,i) => (
            <div key={i} style={{
              position:"absolute", width:40, height:40,
              background: "linear-gradient(135deg, #60a5fa33, #a78bfa33)",
              borderRadius: pos.tr, ...pos
            }} />
          ))}

          {/* Stars bg */}
          {[...Array(12)].map((_,i) => (
            <div key={i} style={{
              position:"absolute",
              top: `${10 + (i*17)%80}%`, left: `${5 + (i*23)%90}%`,
              width: i%3===0 ? 3 : 2, height: i%3===0 ? 3 : 2,
              background: "#a78bfa", borderRadius:"50%", opacity: 0.3 + (i%4)*0.15
            }} />
          ))}

          {/* Top badge */}
          <div style={{ textAlign:"center", marginBottom:20 }}>
            <div style={{
              display:"inline-block", background:"linear-gradient(135deg,#1e3a8a,#1e40af)",
              border:"1px solid #3b82f6", borderRadius:999, padding:"6px 20px",
              fontSize:11, letterSpacing:2, color:"#93c5fd", textTransform:"uppercase"
            }}>شهادة إتمام</div>
          </div>

          {/* Logo */}
          <div style={{ textAlign:"center", marginBottom:12 }}>
            <img src={`data:image/png;base64,${LOGO_B64}`}
              style={{ width:64, height:64, objectFit:"contain", filter:"drop-shadow(0 0 12px rgba(96,165,250,0.6))" }}
              alt="Astrix Hub" />
          </div>

          {/* Company name */}
          <div style={{ textAlign:"center", marginBottom:20 }}>
            <div style={{
              fontSize:22, fontWeight:900, letterSpacing:3,
              background:"linear-gradient(135deg,#60a5fa,#a78bfa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent"
            }}>ASTRIX HUB</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", letterSpacing:1, marginTop:2 }}>منصة الذكاء الاصطناعي</div>
          </div>

          {/* Divider */}
          <div style={{ height:1, background:"linear-gradient(90deg,transparent,#3b82f655,#a78bfa55,transparent)", margin:"0 0 20px" }} />

          <div style={{ textAlign:"center", marginBottom:16 }}>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.5)", marginBottom:8 }}>هذه الشهادة تُقدَّم إلى</div>
            {studentName ? (
              <div style={{
                fontSize:26, fontWeight:900,
                background:"linear-gradient(135deg,#fde68a,#f59e0b)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                borderBottom:"1px solid rgba(245,158,11,0.3)", paddingBottom:8, marginBottom:4
              }}>{studentName}</div>
            ) : (
              <input
                placeholder="اكتب اسمك هنا..."
                value={studentName}
                onChange={e => setStudentName(e.target.value)}
                style={{
                  background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.2)",
                  borderRadius:12, padding:"10px 16px", color:"#fff", fontSize:16,
                  textAlign:"center", width:"100%", outline:"none", fontFamily:"inherit"
                }}
              />
            )}
          </div>

          <div style={{ textAlign:"center", marginBottom:20 }}>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.5)", marginBottom:6 }}>لإتمامه بنجاح كورس</div>
            <div style={{
              fontSize:20, fontWeight:800,
              background:"linear-gradient(135deg,#a78bfa,#60a5fa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent"
            }}>Prompt Engineering</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.45)", marginTop:4 }}>من المبتدئ إلى المحترف • 30 يوماً</div>
          </div>

          {/* Stats row */}
          <div style={{
            display:"flex", justifyContent:"center", gap:24, marginBottom:20,
            background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 20px"
          }}>
            {[{label:"يوم تدريبي",val:"30"},{label:"الأسابيع",val:"4"},{label:"مستوى",val:"متقدم"}].map((s,i) => (
              <div key={i} style={{ textAlign:"center" }}>
                <div style={{ fontSize:18, fontWeight:800, color:"#60a5fa" }}>{s.val}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height:1, background:"linear-gradient(90deg,transparent,#3b82f655,transparent)", margin:"0 0 16px" }} />

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)", marginBottom:2 }}>تاريخ الإصدار</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)" }}>{dateStr}</div>
            </div>
            <div style={{ textAlign:"center" }}>
              <div style={{
                width:60, height:60, borderRadius:"50%",
                background:"linear-gradient(135deg,#1e3a8a,#1e40af)",
                border:"2px solid #3b82f6", display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 0 20px rgba(59,130,246,0.4)"
              }}>
                <div style={{ fontSize:22 }}>🏆</div>
              </div>
            </div>
            <div style={{ textAlign:"left" }}>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)", marginBottom:2 }}>الجهة المانحة</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)", fontWeight:700 }}>ASTRIX HUB</div>
            </div>
          </div>
        </div>

        {!studentName && (
          <div style={{ marginTop:16, fontSize:12, color:"rgba(255,255,255,0.3)", textAlign:"center" }}>
            اكتب اسمك في الحقل أعلاه لتخصيص الشهادة
          </div>
        )}
        {studentName && (
          <div style={{
            marginTop:16, fontSize:13, color:"rgba(96,165,250,0.7)", textAlign:"center",
            background:"rgba(96,165,250,0.08)", borderRadius:12, padding:"10px 20px"
          }}>
            📸 يمكنك التقاط screenshot لحفظ شهادتك ومشاركتها
          </div>
        )}
      </div>
    );
  }

  // Home view
  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(180deg, #0f0c29 0%, #1a1040 50%, #0f0c29 100%)",
      color: "#fff", fontFamily: "'Cairo', 'Segoe UI', sans-serif", direction: "rtl"
    }}>
      {/* Hero */}
      <div style={{ textAlign: "center", padding: "40px 24px 32px" }}>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 8, letterSpacing: 1 }}>
          خطة تعلم • 30 يوماً
        </div>
        <h1 style={{
          fontSize: 38, fontWeight: 900, margin: "0 0 8px",
          background: "linear-gradient(135deg, #a78bfa, #60a5fa)", WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Prompt Engineering
        </h1>
        <div style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", marginBottom: 32 }}>من المبتدئ إلى المحترف</div>

        {/* Big percentage */}
        <div style={{
          fontSize: 72, fontWeight: 900, lineHeight: 1,
          background: "linear-gradient(135deg, #a78bfa, #60a5fa)", WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent", marginBottom: 8
        }}>
          {pct}%
        </div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", marginBottom: 16 }}>
          {totalDone} / 30 يوم مكتمل
        </div>

        {/* Progress bar */}
        <div style={{ maxWidth: 320, margin: "0 auto" }}>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 999, height: 8, overflow: "hidden" }}>
            <div style={{
              width: `${pct}%`, height: "100%",
              background: "linear-gradient(90deg, #a78bfa, #60a5fa)",
              borderRadius: 999, transition: "width 0.5s ease"
            }} />
          </div>
        </div>

        {totalDone === 30 && (
          <div style={{
            marginTop: 20, background: "linear-gradient(135deg, #a78bfa22, #60a5fa22)",
            border: "1px solid #a78bfa55", borderRadius: 16, padding: "16px 20px"
          }}>
            <div style={{ fontSize: 15, color: "#a78bfa", marginBottom: 12 }}>
              🎓 مبروك! أتممت الكورس كاملاً وأصبحت محترف Prompt Engineering!
            </div>
            <button onClick={() => setView("cert")} style={{
              width: "100%", background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
              border: "none", borderRadius: 12, padding: "12px 20px", color: "#fff",
              fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "inherit"
            }}>
              🏆 احصل على شهادتك الآن
            </button>
          </div>
        )}
      </div>

      {/* Weeks */}
      <div style={{ padding: "0 16px 40px", display: "flex", flexDirection: "column", gap: 14 }}>
        {weeks.map((wk, i) => {
          const done = weekDone(wk);
          const wkPct = Math.round((done / wk.days.length) * 100);
          const isLocked = i > 0 && weekDone(weeks[i - 1]) < 5;
          return (
            <div key={wk.id} onClick={() => { if (!isLocked) { setActiveWeek(i); setView("week"); } }}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: `1.5px solid ${done > 0 ? wk.color + "55" : "rgba(255,255,255,0.1)"}`,
                borderRadius: 20, padding: "20px 20px 18px", cursor: isLocked ? "default" : "pointer",
                opacity: isLocked ? 0.45 : 1, transition: "all 0.2s",
                position: "relative", overflow: "hidden"
              }}>

              {/* Accent line */}
              {done > 0 && (
                <div style={{
                  position: "absolute", top: 0, right: 0,
                  width: `${wkPct}%`, height: 3, background: wk.color, borderRadius: "0 20px 0 0"
                }} />
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{wk.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>{wk.subtitle}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 999, height: 5, flex: 1, overflow: "hidden" }}>
                      <div style={{
                        width: `${wkPct}%`, height: "100%",
                        background: `linear-gradient(90deg, ${wk.color}, ${wk.color}99)`,
                        borderRadius: 999, transition: "width 0.4s"
                      }} />
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }}>
                      {done}/{wk.days.length} أيام
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 32, marginRight: 16, marginTop: 4 }}>{isLocked ? "🔒" : wk.emoji}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer tip */}
      <div style={{ textAlign: "center", padding: "0 24px 40px", fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
        اضغط على أي أسبوع للبدء • اضغط على اليوم لتأشيره كمكتمل
      </div>
    </div>
  );
}
