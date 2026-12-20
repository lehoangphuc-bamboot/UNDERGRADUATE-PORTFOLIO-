/* =========================================================================
   content.js — TOÀN BỘ NỘI DUNG CỦA TRANG
   Muốn sửa chữ / thêm ảnh: chỉ cần sửa file này.
   - Ảnh: đặt file .webp vào images/full (bản lớn) và images/thumb (bản nhỏ),
     rồi gọi img("ten-file", "Chú thích").
   - Mỗi đoạn chữ có 2 ngôn ngữ: { vi: "...", en: "..." }
   ========================================================================= */

function img(slug, vi, en) {
  return { slug: slug, caption: { vi: vi || "", en: en || vi || "" } };
}

window.CONTENT = {
  profile: {
    portrait: "nsc",
    aboutPhoto: "blouse",
    eyebrow: { vi: "Kĩ sư Nông học · Đại học Nông Lâm TP.HCM", en: "Agronomy Engineer · Nong Lam University HCMC" },
    name: "Lê Hoàng Phúc",
    headline: {
      vi: "Phát triển sản phẩm từ cây dược liệu — kết nối nghiên cứu khoa học với khởi nghiệp nông nghiệp.",
      en: "Developing products from medicinal plants — bridging scientific research and agricultural start-ups.",
    },
    philosophy: { vi: "Trải nghiệm và truyền cảm hứng", en: "Experience and inspire" },
    motto: { vi: "Gia đình là số 1", en: "Family comes first" },
    story: {
      vi: "Người ta thường nói, khi khỏe mạnh chúng ta có hàng trăm mối lo, nhưng khi ốm đau, sức khỏe là mối bận tâm duy nhất. Hiểu rõ giá trị cốt lõi của cây dược liệu trong việc chữa bệnh, tôi không ngừng trau dồi chuyên môn với khát vọng trở thành một chuyên gia phát triển sản phẩm từ cây dược liệu, mang đến những giải pháp bảo vệ sức khỏe tối ưu và nâng tầm chất lượng sống cho cộng đồng.",
      en: "People often say that when we are healthy we have hundreds of worries, but when we are sick, health becomes our only concern. Understanding the core value of medicinal plants in healing, I constantly develop my expertise with the aspiration of becoming an expert in developing products from medicinal plants, bringing optimal health-protection solutions and elevating the quality of life for the community.",
    },
    stats: [
      { value: "3.58", label: { vi: "GPA tích lũy", en: "Cumulative GPA" } },
      { value: "10+", label: { vi: "Giải thưởng NCKH & khởi nghiệp", en: "Research & start-up awards" } },
      { value: "1", label: { vi: "Bài báo khoa học (năm 3)", en: "Journal article (3rd year)" } },
      { value: "4", label: { vi: "Năm nuôi cấy mô tại lab", en: "Years of lab tissue culture" } },
    ],
  },

  /* ---------------- DỰ ÁN ---------------- */
  projects: [
    {
      group: "research",
      cover: "tong-ket-de-tai-tnk",
      name: { vi: "Thiên niên kiện", en: "Thiên niên kiện (Homalomena occulta)" },
      subtitle: { vi: "Nhân giống cây dược liệu bằng hom", en: "Stem-cutting propagation of a medicinal plant" },
      role: { vi: "Chủ nhiệm đề tài sinh viên", en: "Student project lead" },
      awards: [{ vi: "Đã đăng Tạp chí Nông nghiệp & Phát triển", en: "Published in Journal of Agriculture & Development" }],
      metrics: [
        { value: "85,8%", label: { vi: "Tỷ lệ sống", en: "Survival rate" } },
        { value: "73,3%", label: { vi: "Cây đạt loại 1", en: "Grade-1 plants" } },
        { value: "150 ppm", label: { vi: "NAA tối ưu (60 giây)", en: "Optimal NAA (60 s)" } },
      ],
      objective: {
        vi: "Tối ưu hóa quy trình nhân giống cây dược liệu thiên niên kiện bằng hom. Tìm ra công thức xử lý chất kích thích (NAA) và loại đất trồng (giá thể) tốt nhất để nhân giống cây đạt tỷ lệ sống và chất lượng cao.",
        en: "Optimize the stem-cutting propagation of the medicinal plant Thiên niên kiện: find the best NAA treatment and growing substrate for high survival rate and quality.",
      },
      steps: [
        { vi: "Thí nghiệm 1: Ngâm hom với các nồng độ và thời gian NAA khác nhau để tìm công thức ra rễ tốt nhất.", en: "Experiment 1: Soaking cuttings at different NAA concentrations and durations to find the best rooting formula." },
        { vi: "Thí nghiệm 2: Dùng công thức NAA tối ưu để trồng vào 5 hỗn hợp giá thể (đất, cát, mụn dừa, tro trấu, phân trùn).", en: "Experiment 2: Using the optimal NAA formula on 5 substrate mixtures (soil, sand, coconut coir, rice-husk ash, worm castings)." },
      ],
      result: {
        vi: "Công thức tốt nhất: ngâm hom trong NAA 150 ppm (60 giây), trồng trên giá thể 25% đất + 50% cát + 25% mụn dừa. Cây đạt tỷ lệ sống 85,8%, cao 27,7 cm, đường kính thân 14,4 mm và 73,3% cây đạt chuẩn loại 1 để xuất vườn.",
        en: "Best formula: soak cuttings in NAA 150 ppm (60 s), plant in 25% soil + 50% sand + 25% coconut coir. Survival 85.8%, height 27.7 cm, stem diameter 14.4 mm, and 73.3% of plants reach Grade-1 for nursery release.",
      },
      links: [
        { vi: "Báo cáo tổng kết", en: "Summary report", url: "https://drive.google.com/file/d/1HFYgqk_NYD2eKKze8p7f5OgICy98UiQd/view?usp=drive_link" },
        { vi: "Bài báo khoa học", en: "Scientific article", url: "https://jad.hcmuaf.edu.vn/index.php/jadvn/article/view/1463" },
      ],
      images: [
        img("tong-ket-de-tai-tnk", "Nghiệm thu đề tài Thiên niên kiện", "Project acceptance — Thiên niên kiện"),
        img("bao-khoa-hoc", "Giấy xác nhận bài báo khoa học", "Journal article confirmation"),
      ],
    },
    {
      group: "research",
      cover: "lab",
      name: { vi: "Kim tiền thảo", en: "Kim tiền thảo (Desmodium styracifolium)" },
      subtitle: { vi: "Nảy mầm & vườn ươm có nấm rễ AMF", en: "Germination & nursery growth with AMF" },
      role: { vi: "Khóa luận tốt nghiệp · Thành viên đề tài cấp cơ sở", en: "Graduation thesis · Base-level research team member" },
      awards: [],
      metrics: [
        { value: "86%", label: { vi: "Nảy mầm (GA3 100 ppm)", en: "Germination (GA3 100 ppm)" } },
        { value: "×3,64", label: { vi: "Tỷ lệ cộng sinh AMF", en: "AMF colonization" } },
        { value: "81,2%", label: { vi: "Tỷ lệ xuất vườn", en: "Nursery release" } },
      ],
      objective: {
        vi: "Xác định nồng độ và thời gian xử lý GA3 tối ưu để phá ngủ nghỉ, giúp hạt kim tiền thảo nảy mầm đồng loạt; tìm công thức giá thể phù hợp và đánh giá vai trò của nấm rễ nội cộng sinh (AMF) nhằm nâng cao chất lượng cây con.",
        en: "Determine the optimal GA3 concentration and duration to break seed dormancy, find a suitable substrate, and evaluate the role of arbuscular mycorrhizal fungi (AMF) in seedling quality.",
      },
      intro: {
        vi: "Trực tiếp thiết kế, bố trí và theo dõi toàn bộ số liệu của 2 thí nghiệm (bố trí ngẫu nhiên hoàn toàn, 3 lần lặp lại).",
        en: "Directly designed, set up and tracked all data for 2 experiments (completely randomized design, 3 replications).",
      },
      steps: [
        { vi: "Thí nghiệm 1: Ngâm hạt với GA3 (0, 50, 100, 150 ppm) trong 2, 4, 6 giờ để tìm công thức nảy mầm tốt nhất.", en: "Experiment 1: Soaking seeds in GA3 (0, 50, 100, 150 ppm) for 2, 4, 6 hours to find the best germination formula." },
        { vi: "Thí nghiệm 2: Gieo hạt đã xử lý vào 6 hỗn hợp giá thể (đất, cát, trấu hun), có và không có chủng nấm AMF, theo dõi trong nhà màng.", en: "Experiment 2: Sowing treated seeds into 6 substrate mixes (soil, sand, carbonized rice husk), with and without AMF, in a greenhouse." },
      ],
      result: {
        vi: "GA3 100 ppm (4 giờ) cho tỷ lệ nảy mầm 86%. \"Công thức vàng\" ở vườn ươm là 25% đất + 25% cát + 50% trấu hun kết hợp AMF: cây cao 11,82 cm, 14,32 lá, 36,4 rễ/cây, tỷ lệ rễ cộng sinh 44,67%, sinh khối tươi 4,58 g/cây, xuất vườn 81,2%. Chủng AMF tăng 3,64 lần tỷ lệ cộng sinh và tăng 34,1% chỉ số chất lượng cây con (DQI).",
        en: "GA3 100 ppm (4 h) gave 86% germination. The nursery \"golden formula\" is 25% soil + 25% sand + 50% carbonized rice husk with AMF: 11.82 cm height, 14.32 leaves, 36.4 roots/plant, 44.67% root colonization, 4.58 g fresh biomass, 81.2% nursery release. AMF raised colonization 3.64-fold and seedling quality index (DQI) by 34.1%.",
      },
      links: [
        { vi: "Khóa luận tốt nghiệp", en: "Graduation thesis", url: "https://drive.google.com/file/d/1_9HuWnpzpge8A2lbol8PqK_tvAoOEEHd/view?usp=drive_link" },
      ],
      images: [img("lab", "Phòng thí nghiệm Di truyền & Chọn giống cây trồng", "Plant Genetics & Breeding lab")],
    },
    {
      group: "startup",
      cover: "dogter-leaf",
      name: { vi: "Dogtor Leaf", en: "Dogtor Leaf" },
      subtitle: { vi: "Chỉ khâu tự tiêu từ lá dứa cho thú y", en: "Absorbable veterinary sutures from pineapple leaves" },
      role: { vi: "Leader quản lí dự án", en: "Project lead" },
      awards: [
        { vi: "Giải Nhì Khởi nghiệp Nông nghiệp 2024", en: "2nd Prize — Agri Start-up 2024" },
        { vi: "Giải Ba Ý tưởng NCKH 2024", en: "3rd Prize — Research Ideas 2024" },
      ],
      metrics: [
        { value: { vi: "Giải Nhì", en: "2nd Prize" }, label: { vi: "KNNN 2024", en: "Agri Start-up 2024" } },
        { value: "TORC", label: { vi: "Vật liệu cellulose oxy hóa", en: "Oxidized cellulose material" } },
      ],
      objective: {
        vi: "Phát triển chỉ khâu tự tiêu từ phụ phẩm lá dứa thay thế chỉ khâu tổng hợp. Giải quyết \"nỗi đau\" phải tháo chỉ và nguy cơ nhiễm trùng ở thú cưng, đồng thời tận dụng phế phẩm nông nghiệp để giảm rác thải y tế và chi phí điều trị.",
        en: "Develop absorbable sutures from pineapple-leaf by-products to replace synthetic sutures — removing the need for stitch removal and infection risk in pets while reducing medical waste and treatment costs.",
      },
      intro: {
        vi: "Chiết xuất cellulose từ lá dứa, oxy hóa TEMPO để gắn nhóm carboxyl (-COOH) tạo vật liệu TORC; nhuộm màu (theo dõi tiến trình lành vết thương) và kéo sợi; cuối cùng kiểm định cơ tính, đánh giá theo dược điển và thử nghiệm lâm sàng tại các phòng khám thú y đối tác.",
        en: "Cellulose is extracted from pineapple leaves and TEMPO-oxidized to add carboxyl groups (-COOH), creating TORC; then dyed (to track wound healing) and spun; finally tested mechanically, evaluated against pharmacopoeia standards and clinically trialled at partner veterinary clinics.",
      },
      steps: [],
      result: {
        vi: "Nghiên cứu thành công dòng chỉ khâu tự tiêu mới từ sợi cellulose, giá thành thấp hơn hẳn chỉ khâu tổng hợp. Dự án đạt giải Nhì KNNN 2024 và tiếp tục được phát triển qua đề tài NCKH của khoa Chăn nuôi Thú y.",
        en: "Developed a new absorbable cellulose-fiber suture at a markedly lower cost than synthetic sutures. Won 2nd Prize at Agri Start-up 2024 and continues as a research project at the Faculty of Animal Science & Veterinary Medicine.",
      },
      links: [
        { vi: "Minh chứng", en: "Evidence", url: "https://drive.google.com/file/d/1jxRHYQtYMZFsMWb_7oUXqF3ryiJaEYUE/view?usp=drive_link" },
        { vi: "Báo Người Lao Động", en: "Người Lao Động article", url: "https://tuoitre.vn/nld/khoi-nghiep-tu-giang-duong-196250928173131393.htm" },
      ],
      images: [
        img("dogter-leaf", "Gian trưng bày Dogtor Leaf", "Dogtor Leaf booth"),
        img("nhi-knnn-2024", "Giấy khen Giải Nhì KNNN 2024", "2nd Prize certificate, 2024"),
        img("ba-nckh-2024", "Giấy khen Giải Ba Ý tưởng NCKH 2024", "3rd Prize certificate, Research Ideas 2024"),
      ],
    },
    {
      group: "startup",
      cover: "ecomew-2",
      name: { vi: "EcoMew", en: "EcoMew" },
      subtitle: { vi: "Cát mèo hữu cơ từ bã mía & vỏ cam", en: "Organic cat litter from bagasse & orange peel" },
      role: { vi: "Leader quản lí dự án", en: "Project lead" },
      awards: [{ vi: "Giải Nhất Khởi nghiệp Nông nghiệp 2024", en: "1st Prize — Agri Start-up 2024" }],
      metrics: [
        { value: { vi: "Giải Nhất", en: "1st Prize" }, label: { vi: "KNNN 2024", en: "Agri Start-up 2024" } },
        { value: "100%", label: { vi: "Phân hủy sinh học", en: "Biodegradable" } },
      ],
      objective: {
        vi: "Sản xuất cát mèo hữu cơ từ phụ phẩm nông nghiệp (bã mía, vỏ cam) thay thế cát chứa hóa chất độc hại; giải quyết rác thải khó phân hủy, bảo vệ sức khỏe vật nuôi và thúc đẩy kinh tế tuần hoàn.",
        en: "Produce organic cat litter from agricultural by-products (bagasse, orange peel) to replace chemical litter, tackling non-biodegradable waste, protecting pet health and promoting a circular economy.",
      },
      steps: [
        { vi: "Thu gom và xử lý nguyên liệu: nghiền bã mía, làm than hoạt tính từ vỏ cam, chiết tinh dầu tự nhiên.", en: "Collect and process materials: grind bagasse, make activated carbon from orange peel, extract essential oils." },
        { vi: "Tận dụng phụ phẩm: dùng đường/đạm dư để nuôi tảo, sản xuất phân bón lỏng.", en: "Reuse by-products: surplus sugar/nitrogen feeds algae for liquid fertilizer." },
        { vi: "Phối trộn với gói vi sinh khử mùi và phân giải cellulose.", en: "Blend with odor-eliminating, cellulose-decomposing microbes." },
        { vi: "Ép viên, kiểm định (thấm hút, vón cục, khử mùi) và đóng gói.", en: "Pelletize, test (absorbency, clumping, odor) and package." },
        { vi: "Phân phối đa kênh: TMĐT, cửa hàng thú cưng, siêu thị, đối tác B2B.", en: "Multi-channel distribution: e-commerce, pet stores, supermarkets, B2B." },
      ],
      result: {
        vi: "Sản phẩm EcoMew hoàn thiện: thấm hút vượt trội, khử mùi nhờ than vỏ cam và tinh dầu, phân hủy sinh học 100%, kèm gói vi sinh biến chất thải thành phân compost. Đạt giải Nhất KNNN 2024 và được đề cử cuộc thi SV Startup toàn quốc cùng năm.",
        en: "A finished EcoMew product: highly absorbent, odor-controlling with orange-peel carbon and essential oils, 100% biodegradable, plus a microbial pack that turns waste into compost. Won 1st Prize at Agri Start-up 2024 and was nominated for the national SV Startup competition.",
      },
      links: [{ vi: "Minh chứng", en: "Evidence", url: "https://drive.google.com/file/d/1YsbAU8tRy0sbrQHekAhaLfcWtUU1rvcD/view?usp=drive_link" }],
      images: [
        img("ecomew-2", "Đội EcoMew", "EcoMew team"),
        img("ecomew-3", "Trưng bày sản phẩm EcoMew", "EcoMew product booth"),
        img("bao-cao-4", "Vòng chung kết KNNN 2024", "Agri Start-up 2024 final"),
        img("nhat-knnn-2024", "Giấy khen Giải Nhất KNNN 2024", "1st Prize certificate, 2024"),
      ],
    },
    {
      group: "startup",
      cover: "samcheck-2",
      name: { vi: "SamCheck", en: "SamCheck" },
      subtitle: { vi: "Truy xuất nguồn gốc sâm Ngọc Linh bằng Blockchain & ADN", en: "Ngọc Linh ginseng traceability with Blockchain & DNA" },
      role: { vi: "Leader quản lí dự án", en: "Project lead" },
      awards: [{ vi: "Giải Nhì Khởi nghiệp Nông nghiệp 2025", en: "2nd Prize — Agri Start-up 2025" }],
      metrics: [
        { value: { vi: "Giải Nhì", en: "2nd Prize" }, label: { vi: "KNNN 2025", en: "Agri Start-up 2025" } },
        { value: "5.177", label: { vi: "Hệ số niềm tin", en: "Trust coefficient" } },
        { value: "K3 QN", label: { vi: "Hợp đồng doanh nghiệp", en: "Business contract" } },
      ],
      objective: {
        vi: "Phát triển nền tảng truy xuất nguồn gốc thông minh cho sâm Ngọc Linh, kết hợp Blockchain và xác thực ADN để tạo \"dấu vân tay số\" cho mỗi lô sâm — bảo vệ người tiêu dùng khỏi hàng giả và minh bạch chuỗi giá trị \"từ gốc đến ngọn\".",
        en: "Build a smart traceability platform for Ngọc Linh ginseng, combining Blockchain and DNA authentication to give each batch a \"digital fingerprint\" — protecting consumers from counterfeits and making the value chain transparent.",
      },
      intro: { vi: "Quy trình liên ngành Nông học – Công nghệ thông tin – Kiểm nghiệm sinh học.", en: "An interdisciplinary process across agronomy, IT and biological testing." },
      steps: [
        { vi: "DNA barcode và phân tích hóa học để định danh hoạt chất, tạo mã sinh học riêng.", en: "DNA barcoding and chemical analysis to identify compounds and create a biological code." },
        { vi: "Mã hóa hành trình cây sâm lên Blockchain; QR giới hạn lượt quét và AI phát hiện quét bất thường.", en: "Record the ginseng's journey on Blockchain; scan-limited QR codes and AI to detect abnormal scans." },
        { vi: "Đóng gói dịch vụ B2B (phần mềm, website, tem nhãn) cho hộ trồng và doanh nghiệp sâm, truyền thông tới doanh nghiệp, người tiêu dùng và cơ quan quản lý.", en: "Package as a B2B service (software, website, labels) for growers and businesses, with outreach to businesses, consumers and regulators." },
      ],
      result: {
        vi: "Hoàn thiện hệ thống SamCheck với tem QR bảo mật độc quyền. \"Thông tin minh bạch\" được chứng minh là yếu tố tăng niềm tin mạnh nhất (hệ số 5.177). Dự án có hợp đồng tiên phong với Công ty Sâm Ngọc Linh K3 Quảng Nam và đạt giải Nhì KNNN 2025.",
        en: "Completed SamCheck with an exclusive secure QR stamp. \"Transparent information\" proved the strongest trust driver (coefficient 5.177). Signed a pioneering contract with Sâm Ngọc Linh K3 Quảng Nam and won 2nd Prize at Agri Start-up 2025.",
      },
      links: [
        { vi: "Website đối tác", en: "Partner website", url: "https://samngoclinhk3.vn/" },
        { vi: "Website sản phẩm", en: "Product website", url: "https://samngoclinhk3qn.vn/login" },
        { vi: "Minh chứng", en: "Evidence", url: "https://drive.google.com/file/d/1rr6TpiYgPsfQWoun4DsRKIacz6c8Nd81/view?usp=drive_link" },
      ],
      images: [
        img("samcheck-2", "Thuyết trình hệ thống SamCheck", "Presenting SamCheck"),
        img("samcheck-3", "Vòng thi KNNN 2025", "Agri Start-up 2025 round"),
        img("samcheck-1", "Làm việc nhóm", "Team work session"),
        img("samcheck-4", "Họp dự án", "Project meeting"),
        img("k3-qn3", "Vòng chung kết KNNN 2025", "Agri Start-up 2025 final"),
        img("k3-qn2", "Cùng đối tác Sâm Ngọc Linh K3", "With partner Sâm Ngọc Linh K3"),
        img("k3-qn1", "Gặp gỡ đối tác", "Meeting the partner"),
        img("nhi-knnn-2025", "Giấy khen Giải Nhì KNNN 2025", "2nd Prize certificate, 2025"),
      ],
    },
  ],

  /* ---------------- GIẢI THƯỞNG ---------------- */
  awards: [
    { year: "2025", title: { vi: "Giải Nhì — Khởi nghiệp Nông nghiệp lần VIII", en: "2nd Prize — Agri Start-up Competition (8th)" }, project: "SamCheck", image: img("nhi-knnn-2025", "Giải Nhì KNNN 2025", "2nd Prize, 2025") },
    { year: "2025", title: { vi: "Giải Nhất — Đại sứ Văn hóa đọc", en: "1st Prize — Reading Culture Ambassador" }, project: { vi: "Viết lách", en: "Writing" }, image: img("nhat-vhd-2025", "Giải Nhất Văn hóa đọc 2025", "1st Prize, Reading Culture 2025") },
    { year: "2025", title: { vi: "Thanh niên tiên tiến làm theo lời Bác", en: "Exemplary Youth Following Uncle Ho" }, project: { vi: "Đoàn thanh niên", en: "Youth Union" }, image: img("lam-theo-loi-bac", "Thanh niên tiên tiến làm theo lời Bác 2025", "Exemplary Youth 2025") },
    { year: "2024", title: { vi: "Giải Nhất — Khởi nghiệp Nông nghiệp lần VII", en: "1st Prize — Agri Start-up Competition (7th)" }, project: "EcoMew", image: img("nhat-knnn-2024", "Giải Nhất KNNN 2024", "1st Prize, 2024") },
    { year: "2024", title: { vi: "Giải Nhì — Khởi nghiệp Nông nghiệp lần VII", en: "2nd Prize — Agri Start-up Competition (7th)" }, project: "Dogtor Leaf", image: img("nhi-knnn-2024", "Giải Nhì KNNN 2024", "2nd Prize, 2024") },
    { year: "2024", title: { vi: "Giải Ba — Ý tưởng NCKH lần 7", en: "3rd Prize — Student Research Ideas (7th)" }, project: "Dogtor Leaf", image: img("ba-nckh-2024", "Giải Ba NCKH 2024 — Dogtor Leaf", "3rd Prize 2024 — Dogtor Leaf") },
    { year: "2024", title: { vi: "Giải Ba — Ý tưởng NCKH lần 7", en: "3rd Prize — Student Research Ideas (7th)" }, project: "Ecogiankill", image: img("ba-nckh-2024-ecogiankill", "Giải Ba NCKH 2024 — Ecogiankill", "3rd Prize 2024 — Ecogiankill") },
    { year: "2024", title: { vi: "Giải Poster — Ý tưởng NCKH lần 7", en: "Poster Prize — Student Research Ideas (7th)" }, project: "Ecogiankill", image: img("poster-2", "Giải Poster — Ecogiankill", "Poster Prize — Ecogiankill") },
    { year: "2024", title: { vi: "Giải Poster — Ý tưởng NCKH lần 7", en: "Poster Prize — Student Research Ideas (7th)" }, project: { vi: "Nước rửa thanh trùng Salmonella", en: "Salmonella sanitizing rinse" }, image: img("poster-1", "Giải Poster — Nước rửa thanh trùng", "Poster Prize — sanitizing rinse") },
    { year: "2024", title: { vi: "Giải Nhất — Cuộc thi Văn hóa đọc", en: "1st Prize — Reading Culture Contest" }, project: { vi: "Viết lách", en: "Writing" }, image: img("nhat-vhd-2024", "Giải Nhất Văn hóa đọc 2024", "1st Prize, Reading Culture 2024") },
    { year: "2024", title: { vi: "ADM Awards — Certificate of Achievement", en: "ADM Awards — Certificate of Achievement" }, project: { vi: "Khởi nghiệp nông nghiệp", en: "Agri start-up" }, image: img("vinh-danh-adm", "ADM Awards 2024") },
    { year: "2024", title: { vi: "Sinh viên 5 tốt cấp Liên chi hội", en: "\"5-Merit Student\" (faculty level)" }, project: { vi: "Hội sinh viên", en: "Student Association" }, image: img("sinh-vien-5-tot", "Sinh viên 5 tốt 2024", "5-Merit Student 2024") },
    { year: "2023", title: { vi: "Giải Ba — Ý tưởng NCKH lần 6", en: "3rd Prize — Student Research Ideas (6th)" }, project: { vi: "Túi bảo quản trái cây từ cellulose thân chuối", en: "Fruit bags from banana-stem cellulose" }, image: img("ba-knnn-2023", "Giải Ba NCKH 2023", "3rd Prize, 2023") },
    { year: "2023", title: { vi: "Giải Khuyến khích — Khởi nghiệp Nông nghiệp", en: "Consolation Prize — Agri Start-up Competition" }, project: "Agri-Vista", image: img("kk-knnn-2023", "Giải Khuyến khích KNNN 2023", "Consolation Prize, 2023") },
  ],
  honorPhotos: [
    img("vinh-danh-10", "Lễ tuyên dương SV tiêu biểu KHCN & khởi nghiệp 2024", "Honoring outstanding students 2024"),
    img("vinh-danh-1", "Tuyên dương SV tiêu biểu 2025", "Honored 2025"),
    img("vinh-danh-12", "Tuyên dương năm 2024", "Honored 2024"),
    img("vinh-danh-4", "Vòng chung kết KNNN", "Agri Start-up final"),
    img("vinh-danh-9", "Chương trình tuyên dương", "Honoring ceremony"),
    img("vinh-danh-6", "Lễ tuyên dương", "Honoring ceremony"),
    img("vinh-danh-7", "Lễ tuyên dương", "Honoring ceremony"),
    img("vinh-danh-5", "Nhận giấy khen", "Receiving certificates"),
    img("vinh-danh-8", "Những tấm giấy khen", "Certificates"),
    img("vinh-danh-15", "Nhận giấy khen", "Receiving a certificate"),
    img("vinh-danh-2", "Vinh danh", "Honored"),
    img("vinh-danh-3", "Vinh danh", "Honored"),
    img("vinh-danh-14", "Cùng đồng đội", "With teammates"),
    img("van-hoa-doc", "Trao giải Văn hóa đọc", "Reading Culture award"),
  ],

  /* ---------------- KĨ NĂNG ---------------- */
  skills: {
    expertise: [
      { vi: "Thu thập & xử lí số liệu thống kê", en: "Statistical data collection & analysis" },
      { vi: "Quản lí dịch hại tổng hợp (IPM)", en: "Integrated Pest Management (IPM)" },
      { vi: "Chăm sóc, quản lí cây trồng", en: "Crop care & management" },
      { vi: "Nuôi cấy mô tế bào thực vật", en: "Plant tissue culture" },
      { vi: "Bố trí & theo dõi thí nghiệm", en: "Experimental design & monitoring" },
      { vi: "Nhân giống cây dược liệu", en: "Medicinal plant propagation" },
    ],
    soft: [
      { icon: "📋", vi: "Quản lí dự án", en: "Project management", desc: { vi: "Leader 3 dự án khởi nghiệp đạt giải", en: "Led 3 award-winning start-ups" },
        images: [img("chung-chi-qldn", "Chứng nhận Quản lí dự án", "Project management certificate"), img("kskd", "Khóa đào tạo Khởi sự kinh doanh 2025", "Business start-up training 2025")] },
      { icon: "🎤", vi: "MC", en: "Master of Ceremonies", desc: { vi: "Dẫn chương trình sự kiện, hội nghị", en: "Hosting events and conferences" },
        images: [img("mc1", "MC hội nghị"), img("mc-2", "MC sự kiện", "Event MC"), img("mc-3", "MC lễ trao giải", "Award ceremony MC"), img("mc-4", "MC ngày hội", "Festival MC")] },
      { icon: "🎪", vi: "Tổ chức sự kiện", en: "Event organization", desc: { vi: "Talkshow, workshop, tập huấn", en: "Talkshows, workshops, trainings" },
        images: [img("talkshow-1", "Talkshow"), img("talkshow-2", "Talkshow"), img("talkshow", "Chứng nhận Talkshow AgriTraceVN", "Talkshow certificate"), img("workshop", "Chứng nhận Workshop Nến thơm", "Workshop certificate"), img("mc", "Chứng nhận tổ chức tập huấn", "Training organizer certificate")] },
      { icon: "📊", vi: "Thuyết trình", en: "Presentation", desc: { vi: "Báo cáo đề tài, pitching", en: "Research reports & pitching" },
        images: [img("bao-cao-1", "Báo cáo trước hội đồng", "Presenting to the jury"), img("bao-cao-6", "Thuyết trình", "Presenting"), img("bao-cao-5", "Thuyết trình", "Presenting"), img("bao-cao-2", "Báo cáo đề tài", "Research report")] },
      { icon: "🤖", vi: "Ứng dụng AI", en: "Applied AI", desc: { vi: "Google AI Essentials", en: "Google AI Essentials" }, images: [img("chung-chi-ai", "Chứng chỉ Google AI Essentials", "Google AI Essentials certificate")] },
      { icon: "✍️", vi: "Viết lách", en: "Writing", desc: { vi: "2 lần giải Nhất Văn hóa đọc", en: "Two 1st prizes in Reading Culture contests" },
        images: [img("nhat-vhd-2024", "Giải Nhất 2024", "1st Prize 2024"), img("nhat-vhd-2025", "Giải Nhất 2025", "1st Prize 2025")],
        links: [
          { vi: "Bài viết 2024", en: "Article 2024", url: "https://www.facebook.com/share/p/1C1fQkEUYt/" },
          { vi: "Bài viết 2025", en: "Article 2025", url: "https://www.facebook.com/share/p/19Ez6T7NGG/" },
        ] },
      { icon: "🎨", vi: "Thiết kế", en: "Design", desc: { vi: "Catalog, tờ rơi, bao bì cho Sâm K3QN", en: "Catalog, flyer & packaging for K3QN ginseng" }, images: [],
        links: [
          { vi: "Catalog Sâm K3QN", en: "K3QN catalog", url: "https://drive.google.com/file/d/1z9hNiN93O7Y5cv955vzaYtGBmqHl2ShT/view?usp=drive_link" },
          { vi: "Tờ rơi K3QN", en: "K3QN flyer", url: "https://drive.google.com/file/d/1JtL0bfbrFR5v65A_ef23jEyJ9NEZHl4Q/view?usp=drive_link" },
          { vi: "Mẫu hộp K3QN", en: "K3QN box design", url: "https://drive.google.com/file/d/1XaN1Mkb444HTN5iZHodmuiNxKtU3sD6O/view?usp=drive_link" },
        ] },
    ],
    tools: [
      { name: "Word", slug: "tool-word" },
      { name: "PowerPoint", slug: "tool-pp" },
      { name: "ChatGPT", slug: "tool-chat-gpt" },
      { name: "Canva", slug: "tool-canva" },
      { name: "CapCut Pro", slug: "tool-capcut" },
    ],
  },

  /* ---------------- HỌC VẤN ---------------- */
  education: {
    school: { vi: "Đại học Nông Lâm TP.HCM", en: "Nong Lam University – HCMC" },
    major: { vi: "Ngành Nông học · Lớp DH22NHB · 2022 – 2026", en: "Agronomy · Class DH22NHB · 2022 – 2026" },
    gpa: "3.58",
    gpaLink: "https://drive.google.com/file/d/1557IZ0VNFEe_Fo924ICSL_TVfB7okL8O/view?usp=drive_link",
    scholarships: [
      img("hoc-bong-adm", "Học bổng ADM", "ADM Scholarship"),
      img("hoc-bong-thien-binh", "Học bổng Thiên Bình", "Thien Binh Scholarship"),
      img("hoc-bong-kkht", "Học bổng Khuyến khích học tập", "Academic Encouragement Scholarship"),
      img("hoc-bong-1", "Hành trình Tri thức — trao học bổng", "Scholarship ceremony"),
      img("hoc-bong-2", "Lễ trao học bổng", "Scholarship ceremony"),
    ],
    certificates: [
      img("chung-chi-ai", "Google AI Essentials"),
      img("chung-chi-qldn", "Chứng nhận Quản lí doanh nghiệp", "Business management certificate"),
      img("kskd", "Khởi sự kinh doanh 2025", "Business start-up 2025"),
      img("chung-chi-quoc-phong", "Chứng chỉ GDQP-AN", "National Defense Education certificate"),
      img("tieng-anh-chuyen-nganh", "Olympic Tiếng Anh khoa Nông học 2024", "Agronomy English Olympiad 2024"),
      img("quan-su-1", "Học quân sự", "Military training"),
      img("quan-su-2", "Học quân sự", "Military training"),
    ],
  },

  /* ---------------- KINH NGHIỆM ---------------- */
  experience: {
    work: [
      { year: "2022 – 2025", org: { vi: "Phòng thí nghiệm bộ môn Di truyền & Chọn giống cây trồng", en: "Plant Genetics & Breeding Laboratory" }, role: { vi: "Thành viên — nuôi cấy mô tế bào thực vật", en: "Member — plant tissue culture" }, images: [img("lab", "Phòng lab", "The lab")] },
      { year: "2023", org: { vi: "Công ty TNHH Dalat Hasfarm (2 tháng)", en: "Dalat Hasfarm Co., Ltd. (2 months)" }, role: { vi: "Thực tập sinh", en: "Intern" }, images: [img("ttcs-2b", "Thực tập tại Dalat Hasfarm", "Internship at Dalat Hasfarm"), img("ttcs-2", "Nhà kính hoa cúc", "Chrysanthemum greenhouse")],
        link: { vi: "Kết quả thực tập", en: "Internship results", url: "https://drive.google.com/file/d/1OZmVXkUhO_XeHF4TAKp2Wt3TlIrbmZne/view?usp=drive_link" } },
      { year: "2023", org: { vi: "Trung tâm Ươm tạo Doanh nghiệp Công nghệ", en: "Technology Business Incubation Center" }, role: { vi: "Cộng tác viên văn phòng", en: "Office collaborator" }, images: [] },
      { year: "2022", org: { vi: "Trung tâm Nghiên cứu Nông nghiệp Công nghệ cao TP.HCM (1 tháng)", en: "HCMC Hi-Tech Agriculture Research Center (1 month)" }, role: { vi: "Thực tập viên", en: "Intern" }, images: [] },
    ],
    workNote: {
      vi: "Xác thực kinh nghiệm phòng lab: ThS Nguyễn Thị Thanh Duyên — cán bộ quản lí phòng lab, ntthanhduyen@hcmuaf.edu.vn",
      en: "Lab experience reference: MSc. Nguyễn Thị Thanh Duyên — lab manager, ntthanhduyen@hcmuaf.edu.vn",
    },
    extra: [
      { year: "2025", org: { vi: "CLB Khởi nghiệp (NSC)", en: "Start-up Club (NSC)" }, role: { vi: "Trưởng ban Kĩ năng", en: "Head of Skills Board" }, images: [img("nsc", "CLB Khởi nghiệp NSC", "NSC Start-up Club"), img("clb-nsc", "Chứng nhận thành viên CLB Khởi nghiệp", "Start-up Club membership certificate")] },
      { year: "2024 – 2025", org: { vi: "Liên chi hội Sinh viên khoa Nông học", en: "Faculty of Agronomy Student Association" }, role: { vi: "Hội viên tiêu biểu", en: "Outstanding member" }, images: [img("hoi-sinh-vien-png", "Hội viên tiêu biểu 2024 – 2025", "Outstanding member 2024 – 2025"), img("hoi-sinh-vien", "Hội sinh viên", "Student Association")] },
      { year: "2022 – 2024", org: { vi: "CLB Khởi nghiệp (NSC)", en: "Start-up Club (NSC)" }, role: { vi: "Thành viên", en: "Member" }, images: [] },
      { year: "2022", org: { vi: "Đội Công tác xã hội", en: "Social Work Team" }, role: { vi: "Tình nguyện viên", en: "Volunteer" }, images: [img("doi-ctxh-1", "Đội CTXH"), img("doi-ctxh-2", "Hiến máu nhân đạo cùng đội CTXH", "Blood drive with the team")] },
    ],
  },

  /* ---------------- ĐÁNH GIÁ ---------------- */
  testimonials: [
    {
      group: { vi: "Cấp trên", en: "Supervisor" },
      author: { vi: "ThS Nguyễn Phạm Hồng Lan", en: "MSc. Nguyễn Phạm Hồng Lan" },
      role: { vi: "Cố vấn học tập — Chủ nhiệm lớp DH22NHB", en: "Academic advisor — Homeroom teacher, DH22NHB" },
      content: {
        vi: "Tuy hoàn cảnh gia đình khó khăn nhưng ứng viên Phúc luôn không ngừng phấn đấu, nỗ lực, chăm chỉ, kiên trì hoàn thành tốt việc học và kết quả ngày càng tiến bộ. Ứng viên Phúc rất khiêm tốn, ham học hỏi, đặc biệt là trong chuyên ngành đang theo học. Bên cạnh đó, ứng viên Phúc cũng chủ động tham gia thực hiện, hỗ trợ các đề tài nghiên cứu khoa học cấp cơ sở cùng Thầy Cô, bạn bè và đã có nhiều thành tích đáng kể như Giải 3 Sinh viên Nông Lâm với Ý tưởng Nghiên cứu Khoa học, thiết kế poster nghiên cứu khoa học ấn tượng và nhiều lần đạt giải cao trong các cuộc thi Khởi nghiệp Nông nghiệp do Trung tâm Ươm tạo doanh nghiệp, ADM Awards tổ chức; đặc biệt là ứng viên Phúc còn tham gia viết và đăng báo khoa học trên Tạp chí Nông nghiệp và Phát triển của Trường khi mới là sinh viên năm 3.",
        en: "Despite difficult family circumstances, Phúc has continuously strived, worked hard and persevered, with steadily improving results. He is humble and eager to learn, especially in his major. He actively took part in base-level research projects with lecturers and friends, achieving notable results such as 3rd Prize in the Nong Lam Student Research Ideas competition, an impressive research poster, and repeated high prizes in Agricultural Start-up competitions organized by the Business Incubation Center and ADM Awards; notably, he also co-wrote and published a scientific article in the University's Journal of Agriculture and Development as a third-year student.",
      },
      link: { vi: "Xem minh chứng", en: "View proof", url: "https://drive.google.com/file/d/1bXBkABT5n37AfCdWikA2Jm08o01krObA/view?usp=drive_link" },
    },
    {
      group: { vi: "Khách hàng", en: "Client" },
      author: { vi: "Giám đốc công ty", en: "Company Director" },
      role: { vi: "Công ty CP Sâm Ngọc Linh K3 Quảng Nam", en: "Sâm Ngọc Linh K3 Quảng Nam JSC" },
      content: {
        vi: "Phúc là một sinh viên năng động, có tinh thần cầu tiến, làm việc nghiêm túc, biết lắng nghe vấn đề và đề xuất giải pháp phù hợp.",
        en: "Phúc is a dynamic student with a strong drive to improve; he works seriously, listens to problems and proposes suitable solutions.",
      },
      verify: { vi: "Liên hệ xác thực: 0985 379 379", en: "Reference contact: 0985 379 379" },
    },
    {
      group: { vi: "Đồng nghiệp", en: "Colleague" },
      author: { vi: "Luận", en: "Luận" },
      role: { vi: "Thành viên đề tài NCKH sinh viên Thiên niên kiện", en: "Member of the Thiên niên kiện student research project" },
      content: {
        vi: "Phúc là người hài hước, vui vẻ, luôn sẵn lòng lắng nghe khi người khác nói, không ngắt lời. Khi gặp vấn đề trong đề tài, bạn không đổ lỗi mà bình tĩnh ngồi xuống họp nhóm tìm cách giải quyết. Luôn giúp đỡ và hỗ trợ tôi nhiều vấn đề trong học tập và cuộc sống, chúc Phúc công tác thuận lợi.",
        en: "Phúc is humorous and cheerful, always willing to listen without interrupting. When problems arose in the project, he didn't blame anyone but calmly sat the team down to find a solution. He has always helped me in study and life — wishing Phúc every success.",
      },
      verify: { vi: "Liên hệ xác minh: 0784 253 230", en: "Reference contact: 0784 253 230" },
    },
    {
      group: { vi: "Đồng đội", en: "Teammate" },
      author: { vi: "Yến", en: "Yến" },
      role: { vi: "Thành viên dự án Dogtor Leaf — ĐH Khoa học Tự nhiên", en: "Dogtor Leaf team member — University of Science" },
      content: {
        vi: "Được làm bạn với bạn Phúc là may mắn lắm đấy. Cảm ơn vì đã luôn cho tao nhiều kỉ niệm khó quên và những trải nghiệm đặc biệt. Chúc bạn tôi sẽ luôn gặp được những người hỗ trợ đặc biệt trong lúc gian khó nha.",
        en: "Being friends with Phúc is such luck. Thanks for all the unforgettable memories and special experiences. I hope you always find people who support you through hard times.",
      },
      images: [img("thu-tay-yen", "Thư tay của Yến", "Handwritten letter from Yến")],
    },
  ],

  /* ---------------- HOẠT ĐỘNG ---------------- */
  activities: [
    { vi: "Gây quỹ Lớp học tình thương", en: "Fundraising for a charity class", cover: "thien-nguyen-1",
      images: [img("thien-nguyen-1", "Lớp học tình thương", "Charity class"), img("thien-nguyen-4", "Cùng các em nhỏ", "With the children"), img("thien-nguyen-2", "Sinh hoạt cùng các em", "Activities with the kids"), img("thien-nguyen-5", "Gây quỹ", "Fundraising")] },
    { vi: "Hiến máu nhân đạo", en: "Blood donation", cover: "hien-mau",
      images: [img("hien-mau", "Hiến máu", "Donating blood"), img("hien-mau-png", "Chứng nhận hiến máu", "Blood donation certificates")] },
    { vi: "Phát cơm từ thiện", en: "Charity meals", cover: "thien-nguyen-3", images: [img("thien-nguyen-3", "Phát cơm từ thiện", "Charity meal distribution")] },
    { vi: "Đội Công tác xã hội", en: "Social Work Team", cover: "doi-ctxh-1", images: [img("doi-ctxh-1", "Đội CTXH"), img("doi-ctxh-2", "Hiến máu cùng đội", "Blood drive")] },
    { vi: "Đoàn thanh niên", en: "Youth Union", cover: "doan-thanh-nien", images: [img("doan-thanh-nien", "Đại hội Chi đoàn", "Youth Union congress"), img("mc1", "Hội nghị Chi đoàn DH22NHB", "Youth Union conference"), img("lam-theo-loi-bac", "Thanh niên tiên tiến làm theo lời Bác", "Exemplary Youth")] },
    { vi: "Tình nguyện", en: "Volunteering", cover: "tinh-nguyen-moi-truong", images: [img("tinh-nguyen-moi-truong", "Tình nguyện vì môi trường 2024", "Environmental volunteering 2024"), img("thien-nguyen-trung-thu", "Thiện nguyện Trung thu 2023", "Mid-Autumn charity 2023")] },
  ],
  activityLinks: [
    { vi: "Thư mục ảnh hoạt động khác", en: "More activity photos", url: "https://drive.google.com/drive/folders/1d8aBZxSaPr8VNnamQVZOdtSEFRJfbG7W?usp=drive_link" },
    { vi: "Thư mục giấy khen, chứng nhận khác", en: "More certificates", url: "https://drive.google.com/drive/folders/1gHs7cNPQ7BYzx8nK2WVB8Fdhm0JElKbc?usp=drive_link" },
  ],

  /* ---------------- LIÊN HỆ ---------------- */
  contact: {
    emails: ["lehoangphuc29062004@gmail.com", "22113063@st.hcmuaf.edu.vn"],
    phone: "0348166285",
    phoneDisplay: "0348 166 285",
    linkedin: "https://www.linkedin.com/in/phúc-lê-hoàng-57915a38b",
  },
};
