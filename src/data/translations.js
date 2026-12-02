const CATEGORY_ZH = {
  all: "全部",
  Diver: "潜水表",
  Chronograph: "计时码表",
  Automatic: "自动机械",
  "Sport & Digital": "运动数显",
};

const CATEGORY_EN = {
  all: "All",
  Diver: "Diver",
  Chronograph: "Chronograph",
  Automatic: "Automatic",
  "Sport & Digital": "Sport & Digital",
};

const ARTICLE_ZH = {
  "proporsi-diameter-38-39mm-lug-to-lug": {
    category: "人体工学与设计",
    title: "为什么 38–39 mm 表径重新成为腕间黄金尺寸",
    subtitle:
      "不只是复古情怀：表耳上下间距（Lug-to-Lug）与表壳厚度，才真正决定一枚腕表能否全天 12 小时舒适佩戴。",
    readTime: "阅读约 4 分钟",
    date: "2026年11月18日",
    imageCaption:
      "在 Senopati 工作室用精密不锈钢游标卡尺实测 39 mm 表壳与 47.8 mm 下弯表耳间距。",
    excerpt:
      "许多买家只看规格表上的表壳直径，但上下表耳尖端距离（Lug-to-Lug）才真正决定了腕表在手腕骨骼上的贴合度。",
  },
  "magnetisasi-pegas-rambut-nivachron-coaxial": {
    category: "维修台手记",
    title: "为什么机械表会突然每天快走 40 秒",
    subtitle:
      "送到我们校表台检测的机械表中，近 60% 并非摔坏，而是受笔记本电脑音箱或无线磁吸充电器磁化所致。",
    readTime: "阅读约 5 分钟",
    date: "2026年11月11日",
    imageCaption:
      "镀铑日内瓦纹夹板下的金色摆轮与蓝色防磁硅游丝结构微距视图。",
    excerpt:
      "笔记本掌托音箱、皮包磁吸扣和手机 MagSafe 磁环，都是传统合金游丝隐形的磁场杀手。",
  },
  "perawatan-gasket-diver-watch-sebelum-ke-laut": {
    category: "保养指南",
    title: "200M 防水背后的真实含义与橡胶密封圈寿命",
    subtitle:
      "腕表的防水能力并非永久不变的金属属性，而是依赖表冠颈部与底盖内几枚细薄橡胶密封圈的弹性。",
    readTime: "阅读约 4 分钟",
    date: "2026年11月3日",
    imageCaption:
      "旋入式表冠螺纹套筒与三重氟橡胶 O 型密封圈耐受 20 BAR 水压结构。",
    excerpt:
      "不少 200 米或 300 米潜水表佩戴者以为随时可下水，却忽略了汗液、香水与温差会让橡胶垫圈老化变硬。",
  },
  "memahami-kristal-safir-box-form-vs-domed-mineral": {
    category: "材质与光学",
    title: "盒形蓝宝石表镜、拱形矿物质玻璃与防眩光镀膜",
    subtitle:
      "为什么正装腕表保留带有边缘折射的拱形表镜，而现代工具表大多选择内层防眩光镀膜蓝宝石。",
    readTime: "阅读约 4 分钟",
    date: "2026年10月26日",
    imageCaption:
      "高拱盒形蓝宝石表镜与内侧防眩光蓝色折射边缘微距实拍。",
    excerpt:
      "表镜不仅是防尘护盖——拱度曲线与 AR 防眩光镀膜位置决定了阳光下表盘色彩的通透程度。",
  },
};

const ARTICLE_EN = {
  "proporsi-diameter-38-39mm-lug-to-lug": {
    category: "Ergonomics & Design",
    title: "Why 38–39 mm Cases Are Returning as the Sweet Spot on the Wrist",
    subtitle:
      "More than vintage nostalgia: lug-to-lug span and case thickness decide whether a watch truly wears comfortably for 12 hours a day.",
    readTime: "4 min read",
    date: "November 18, 2026",
    imageCaption:
      "Measuring a 39 mm case and 47.8 mm curved lug-to-lug span on a steel vernier caliper at Senopati Gallery.",
    excerpt:
      "Many buyers look only at case diameter on spec sheets, even though tip-to-tip lug-to-lug length governs how a watch sits across your wrist.",
  },
  "magnetisasi-pegas-rambut-nivachron-coaxial": {
    category: "Watchmaker Bench Notes",
    title: "When an Automatic Watch Suddenly Runs 40 Seconds Fast a Day",
    subtitle:
      "Nearly 60% of mechanical watches brought to our timing bench aren't damaged by impact—they are magnetized by laptops and wireless chargers.",
    readTime: "5 min read",
    date: "November 11, 2026",
    imageCaption:
      "Macro view of a gold balance wheel and anti-magnetic blue silicon hairspring beneath Côtes de Genève bridges.",
    excerpt:
      "Laptop palm-rest speakers, magnetic bag clasps, and MagSafe phone rings are silent enemies of conventional Nivarox hairsprings.",
  },
  "perawatan-gasket-diver-watch-sebelum-ke-laut": {
    category: "Care & Service Guide",
    title: "What 200M Water Resistance Actually Means & Rubber Gasket Lifespan",
    subtitle:
      "Water resistance isn't a permanent steel trait—it relies on thin rubber O-rings inside the crown tube and caseback.",
    readTime: "4 min read",
    date: "November 3, 2026",
    imageCaption:
      "Cross-section of a threaded screw-down crown tube with triple Viton O-ring gaskets rated for 20 BAR hydrostatic pressure.",
    excerpt:
      "Many 200m or 300m dive watch owners assume they are waterproof forever, forgetting that sweat, soap, and heat harden rubber seals.",
  },
  "memahami-kristal-safir-box-form-vs-domed-mineral": {
    category: "Materials & Optics",
    title: "Box-Form Sapphire, Domed Mineral Crystal, and Anti-Reflective Coatings",
    subtitle:
      "Why dress watches keep curved crystals that distort dial edges, while instrument watches favor sapphire with underside AR coating.",
    readTime: "4 min read",
    date: "October 26, 2026",
    imageCaption:
      "Low-angle macro profile of a raised box-form sapphire crystal with blue underside anti-reflective edge refraction.",
    excerpt:
      "A watch crystal is more than a dust cover—its curvature and AR coating placement define dial contrast in bright sunlight.",
  },
};

const PRODUCT_DESC_ZH = {
  "IC-SUB-126":
    "41 mm 904L 蚝式钢潜水经典，搭载 120 齿单向陶瓷表圈、蓝色 Parachrom 游丝与 70 小时动力储存。",
  "IC-SPD-310":
    "手动上链同轴至臻天文台计时腕表，抗 15,000 高斯强磁场，配有阶梯盘面、测速外圈与渐缩五珠链。",
  "IC-PRX-80":
    "10.9 mm 纤薄酒桶一体式表链设计，冰蓝色华夫格纹表盘与 80 小时动力储存 Nivachron 机芯。",
  "IC-ALP-121":
    "经典日式户外探险机械表，搭载祖母绿太阳纹表盘、金色教堂指针、内置指南针圈与 200 米防水。",
  "IC-BB58-01":
    "39 mm 复古黄金比例潜水表，表壳厚度仅 11.9 mm，搭载天文台认证自产机芯与雪花指针。",
  "IC-MON-11":
    "1969 年传奇方形防水赛车计时码表，采用左侧表冠、斜切蓝宝石表镜与打孔真皮表带。",
  "IC-KFM-38":
    "紧凑 38 mm 军风野战机械腕表，高对比 24 小时哑光黑盘搭配 80 小时手动上链 H-50 机芯。",
  "IC-OAK-2100":
    "高强度防震双显运动腕表，支持 20 BAR 防水深度、双液晶视窗与户外高亮度照明。",
  "IC-PRM-200":
    "符合 ISO 6425 标准的 光动能 200 米潜水表，满电后在完全黑暗中仍可走时长达 6 个月。",
  "IC-BAM-07":
    "纤薄正装机械表，采用银色太阳纹盘面、立体切面条钉、星期日历显示与经典压纹皮带。",
  "IC-PR5-16":
    "致敬 1970 年代赛车的熊猫配色自动计时码表，配测速外圈、三眼计时盘与拉丝精钢表链。",
  "IC-FNX-7P":
    "钛金属表圈多频段 GPS 太阳能户外运动腕表，配蓝宝石太阳能镜片与实时海拔轨迹导航。",
};

const PRODUCT_DESC_EN = {
  "IC-SUB-126":
    "41 mm Oystersteel 904L dive icon featuring a 120-click unidirectional Cerachrom ceramic bezel, blue Parachrom hairspring, and 70-hour power reserve.",
  "IC-SPD-310":
    "Manual-winding Co-Axial Master Chronometer resistant to 15,000 Gauss with a step dial, dot-over-ninety tachymeter bezel, and tapering 5-link bracelet.",
  "IC-PRX-80":
    "Slim 10.9 mm integrated tonneau case with satin-brushed steel bracelet, ice-blue waffle tapisserie dial, and 80-hour Nivachron power reserve.",
  "IC-ALP-121":
    "Classic Japanese mountain field watch with emerald sunburst dial, gold cathedral hands, internal compass ring via 4 o'clock crown, and 200m water resistance.",
  "IC-BB58-01":
    "Vintage-proportioned 39 mm diver measuring 11.9 mm thin and 47.8 mm lug-to-lug, powered by COSC-certified manufacture Calibre MT5402.",
  "IC-MON-11":
    "World's first square water-resistant chronograph since 1969 featuring a left-hand crown, beveled box sapphire crystal, and perforated racing leather strap.",
  "IC-KFM-38":
    "Compact 38 mm mechanical field watch with high-contrast 24-hour matte black dial and hand-wound Calibre H-50 delivering 80 hours of power reserve.",
  "IC-OAK-2100":
    "Shock-resistant rugged analog-digital sport timepiece with 20 BAR water resistance, twin LCD displays, and high-output dual illumination.",
  "IC-PRM-200":
    "ISO 6425 certified solar Eco-Drive diver engineered to run up to 6 months in total darkness on a single full light charge.",
  "IC-BAM-07":
    "Slim classic dress timepiece featuring a silver sunray dial, faceted baton markers, day-date window, and textured leather strap.",
  "IC-PR5-16":
    "1970s motorsport-inspired panda dial automatic chronograph with mineral tachymeter bezel, recessed subdials, and brushed steel bracelet.",
  "IC-FNX-7P":
    "Titanium-bezel multisport navigation instrument with Power Sapphire solar charging lens, multi-band GNSS receiver, and real-time elevation profiles.",
};

export function localizeCategory(category, lang = "id") {
  if (lang === "zh") return CATEGORY_ZH[category] || category;
  if (lang === "en") return CATEGORY_EN[category] || category;
  if (category === "all") return "Semua";
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function localizeProduct(product, lang = "id") {
  if (!product) return product;
  if (lang === "zh") {
    return {
      ...product,
      description: PRODUCT_DESC_ZH[product.sku] || product.description,
    };
  }
  if (lang === "en") {
    return {
      ...product,
      description: PRODUCT_DESC_EN[product.sku] || product.description,
    };
  }
  return product;
}

export function localizeArticle(article, lang = "id") {
  if (!article) return article;
  if (lang === "zh") {
    const zh = ARTICLE_ZH[article.slug];
    return zh ? { ...article, ...zh } : article;
  }
  if (lang === "en") {
    const en = ARTICLE_EN[article.slug];
    return en ? { ...article, ...en } : article;
  }
  return article;
}
