// Data Default awal yang sudah dilengkapi Bahasa Banjar
const dataAwal = [
    
  { "inggris": "father", "indo": "ayah", "banjar": "abah" },
  { "inggris": "brother", "indo": "kakak lelaki", "banjar": "abang" },
  { "inggris": "noisy", "indo": "ribut", "banjar": "abut" },
  { "inggris": "shrimp paste", "indo": "terasi", "banjar": "acan" },
  { "inggris": "aunt", "indo": "bibi", "banjar": "acil" },
  { "inggris": "wait", "indo": "tunggu", "banjar": "adang" },
  { "inggris": "buffalo", "indo": "kerbau", "banjar": "adangan" },
  { "inggris": "sibling", "indo": "adik", "banjar": "ading" },
  { "inggris": "match", "indo": "tanding", "banjar": "adu" },
  { "inggris": "stutter", "indo": "gagap", "banjar": "aga" },
  { "inggris": "sunday", "indo": "minggu", "banjar": "ahat" },
  { "inggris": "gosh", "indo": "astaga", "banjar": "akay" },
  { "inggris": "i", "indo": "aku", "banjar": "aku" },
  { "inggris": "exceeding", "indo": "melebihi", "banjar": "alahan" },
  { "inggris": "eagle", "indo": "elang", "banjar": "alang" },
  { "inggris": "centipede", "indo": "kelabang", "banjar": "alilipan" },
  { "inggris": "girl", "indo": "gadis", "banjar": "aluh" },
  { "inggris": "gold", "indo": "emas", "banjar": "amas" },
  { "inggris": "quiet", "indo": "pendiam", "banjar": "ambak" },
  { "inggris": "carpet", "indo": "kain permadani", "banjar": "ambal" },
  { "inggris": "terrace", "indo": "teras", "banjar": "ambin" },
  { "inggris": "own", "indo": "punya", "banjar": "ambit" },
  { "inggris": "match", "indo": "tanding", "banjar": "ba'adu" },
  { "inggris": "move", "indo": "pindah", "banjar": "ba'alih" },
  { "inggris": "tie", "indo": "ikat", "banjar": "babat" },
  { "inggris": "stay", "indo": "berdiam", "banjar": "bagana" },
  { "inggris": "joke", "indo": "bergurau", "banjar": "bagaya" },
  { "inggris": "roll", "indo": "bergelinding", "banjar": "bagulir" },
  { "inggris": "stay up", "indo": "bergadang", "banjar": "bagadang" },
  { "inggris": "breathe", "indo": "bernafas", "banjar": "bahinak" },
  { "inggris": "drag", "indo": "seret", "banjar": "bair" },
  { "inggris": "stop", "indo": "berhenti", "banjar": "bamandak" },
  { "inggris": "burn", "indo": "bakar", "banjar": "bambak" },
  { "inggris": "transvestite", "indo": "waria", "banjar": "bancir" },
  { "inggris": "spread", "indo": "bentang", "banjar": "bantang" },
  { "inggris": "turn", "indo": "membelok", "banjar": "bapiluk" },
  { "inggris": "lie down", "indo": "berbaring", "banjar": "barabah" },
  { "inggris": "clean", "indo": "bersih", "banjar": "barasih" },
  { "inggris": "all", "indo": "semuanya", "banjar": "barata-an" },
  { "inggris": "ask", "indo": "bertanya", "banjar": "batakun" },
  { "inggris": "loose", "indo": "longgar", "banjar": "baunggal" },
  { "inggris": "can", "indo": "kalau", "banjar": "bélék" },
  { "inggris": "take", "indo": "ambil", "banjar": "bibit" },
  { "inggris": "different", "indo": "beda", "banjar": "bida" },
  { "inggris": "accurate", "indo": "jitu", "banjar": "bidik" },
  { "inggris": "cucumber", "indo": "timun", "banjar": "bilungka" },
  { "inggris": "beautiful", "indo": "cantik", "banjar": "bingking" },
  { "inggris": "carry", "indo": "tenteng", "banjar": "binting" },
  { "inggris": "skewer", "indo": "lidi", "banjar": "biting" },
  { "inggris": "turtle", "indo": "penyu", "banjar": "biyuku" },
  { "inggris": "beautiful", "indo": "cantik", "banjar": "bungas" },
  { "inggris": "arrogant", "indo": "sombong", "banjar": "buhau" },
  { "inggris": "true", "indo": "benar", "banjar": "bujur" },
  { "inggris": "thick", "indo": "kental", "banjar": "bukat" },
  { "inggris": "bamboo", "indo": "bambu", "banjar": "buluh" },
  { "inggris": "return", "indo": "pulang", "banjar": "bulik" },
  { "inggris": "tuber", "indo": "umbi", "banjar": "bungkah" },
  { "inggris": "broken", "indo": "jebol", "banjar": "bungkas" },
  { "inggris": "stupid", "indo": "bodoh", "banjar": "bungul" },
  { "inggris": "swollen", "indo": "bengkak", "banjar": "buntau" },
  { "inggris": "leaking", "indo": "bocor", "banjar": "buntus" },
  { "inggris": "wasteful", "indo": "boros", "banjar": "burancah" },
  { "inggris": "potbelly", "indo": "buncit", "banjar": "buris" },
  { "inggris": "bottom", "indo": "pantat", "banjar": "burit" },
  { "inggris": "hernia", "indo": "hernia", "banjar": "burut" },
  { "inggris": "branch", "indo": "cabang", "banjar": "cabang" },
  { "inggris": "obscene", "indo": "cabul", "banjar": "cabul" },
  { "inggris": "plunge", "indo": "cebur", "banjar": "cabur" },
  { "inggris": "pull", "indo": "cabut", "banjar": "cabut" },
  { "inggris": "smallpox", "indo": "cacar", "banjar": "cacar" },
  { "inggris": "worm", "indo": "cacing", "banjar": "cacing" },
  { "inggris": "pillar", "indo": "tiang", "banjar": "cagak" },
  { "inggris": "candidate", "indo": "calon", "banjar": "cagar" },
  { "inggris": "upright", "indo": "tegak", "banjar": "cagat" },
  { "inggris": "mix", "indo": "campur", "banjar": "campur" },
  { "inggris": "chop", "indo": "cincang", "banjar": "cancang" },
  { "inggris": "addicted", "indo": "ketagihan", "banjar": "candu" },
  { "inggris": "cup", "indo": "cangkir", "banjar": "cangkir" },
  { "inggris": "hoe", "indo": "cangkul", "banjar": "cangkul" },
  { "inggris": "low", "indo": "rendah", "banjar": "capak" },
  { "inggris": "strangle", "indo": "cekik", "banjar": "cekek" },
  { "inggris": "clever", "indo": "cerdik", "banjar": "cerdek" },
  { "inggris": "teapot", "indo": "teko", "banjar": "cirat" },
  { "inggris": "torch", "indo": "obor", "banjar": "colok" },
  { "inggris": "pickpocket", "indo": "pencopet", "banjar": "copet" },
  { "inggris": "strikeout", "indo": "coret", "banjar": "coret" },
  { "inggris": "grandchild", "indo": "cucu", "banjar": "cucu" },
  { "inggris": "burn", "indo": "bakar", "banjar": "cucul" },
  { "inggris": "vinegar", "indo": "cuka", "banjar": "cuka" },
  { "inggris": "naughty", "indo": "nakal", "banjar": "culas" },
  { "inggris": "dip", "indo": "celup", "banjar": "culup" },
  { "inggris": "slanting", "indo": "condong", "banjar": "cundai" },
  { "inggris": "appear", "indo": "muncul", "banjar": "cungul" },
  { "inggris": "steal", "indo": "curi", "banjar": "cuntan" },
  { "inggris": "sick", "indo": "sakit", "banjar": "garing" },
  { "inggris": "big", "indo": "besar", "banjar": "ganal" },
  { "inggris": "hold", "indo": "genggam", "banjar": "ganggam" },
  { "inggris": "bracelet", "indo": "gelang", "banjar": "galang" },
  { "inggris": "strong", "indo": "kuat", "banjar": "gancang" },
  { "inggris": "bloated", "indo": "kembung", "banjar": "gambung" },
  { "inggris": "balloon", "indo": "balon", "banjar": "galambungan" },
  { "inggris": "stale", "indo": "anyir", "banjar": "ganyir" },
  { "inggris": "dipper", "indo": "timun", "banjar": "gayung" },
  { "inggris": "fast", "indo": "cepat", "banjar": "hancap" },
  { "inggris": "great", "indo": "hebat", "banjar": "harat" },
  { "inggris": "jealous", "indo": "cemburu", "banjar": "hara" },
  { "inggris": "new", "indo": "baru", "banjar": "hanyar" },
  { "inggris": "happy", "indo": "senang", "banjar": "himung" },
  { "inggris": "smell", "indo": "cium", "banjar": "hingut" },
  { "inggris": "stuffy", "indo": "pengap", "banjar": "humap" },
  { "inggris": "bite", "indo": "gigit", "banjar": "igut" },
  { "inggris": "tongue", "indo": "lidah", "banjar": "ilat" },
  { "inggris": "hold", "indo": "pegang", "banjar": "ingkut" },
  { "inggris": "catch", "indo": "tangkap", "banjar": "jamba" },
  { "inggris": "tall", "indo": "jangkung", "banjar": "junggau" },
  { "inggris": "touch", "indo": "sentuh", "banjar": "japai" },
  { "inggris": "take", "indo": "ambil", "banjar": "juhut" },
  { "inggris": "turmeric", "indo": "kunyit", "banjar": "janar" },
  { "inggris": "shift", "indo": "geser", "banjar": "kitar" },
  { "inggris": "faded", "indo": "pudar", "banjar": "kubas" },
  { "inggris": "long", "indo": "lama", "banjar": "lawas" },
  { "inggris": "wide", "indo": "luas", "banjar": "liga" },
  { "inggris": "knee", "indo": "lutut", "banjar": "lintuhut" },
  { "inggris": "expensive", "indo": "mahal", "banjar": "larang" },
  { "inggris": "man", "indo": "laki-laki", "banjar": "lalakian" },
  { "inggris": "slippery", "indo": "licin", "banjar": "lincar" },
  { "inggris": "weak", "indo": "lemah", "banjar": "lamah" },
  { "inggris": "fat", "indo": "gemuk", "banjar": "lamak" },
  { "inggris": "dent", "indo": "penyok", "banjar": "limpak" },
  { "inggris": "sour", "indo": "asam", "banjar": "masam" },
  { "inggris": "face", "indo": "wajah", "banjar": "muha" },
  { "inggris": "mouth", "indo": "mulut", "banjar": "muntung" },
  { "inggris": "phlegm", "indo": "dahak", "banjar": "dahak" },
  { "inggris": "sweat-dirt", "indo": "daki", "banjar": "daki" },
  { "inggris": "blood", "indo": "darah", "banjar": "darah" },
  { "inggris": "tie", "indo": "dasi", "banjar": "dasi" },
  { "inggris": "curtain", "indo": "tirai", "banjar": "dinding" },
  { "inggris": "cold", "indo": "dingin", "banjar": "dingin" },
  { "inggris": "money", "indo": "uang", "banjar": "duit" },
  { "inggris": "bored", "indo": "bosan", "banjar": "dulak" },
  { "inggris": "incense", "indo": "dupa", "banjar": "dupa" },
  { "inggris": "thorn", "indo": "duri", "banjar": "duri" },
  { "inggris": "bucket", "indo": "ember", "banjar": "ember" },
  { "inggris": "short", "indo": "pendek", "banjar": "endek" },
  { "inggris": "wallet", "indo": "dompet", "banjar": "epok" },
  { "inggris": "slander", "indo": "fitnah", "banjar": "fitnah" },
  { "inggris": "tusk", "indo": "gading", "banjar": "gading" },
  { "inggris": "crow", "indo": "gagak", "banjar": "gagak" },
  { "inggris": "girl", "indo": "gadis", "banjar": "galuh" },
  { "inggris": "picture", "indo": "gambar", "banjar": "gambar" },
  { "inggris": "easy", "indo": "mudah", "banjar": "gampang" },
  { "inggris": "flour", "indo": "tepung terigu", "banjar": "gandum" },
  { "inggris": "strange", "indo": "aneh", "banjar": "ganjil" },
  { "inggris": "crazy", "indo": "gila", "banjar": "gila" },
  { "inggris": "lick", "indo": "jilat", "banjar": "gilat" },
  { "inggris": "lipstick", "indo": "lipstik", "banjar": "gincu" },
  { "inggris": "sugar", "indo": "gula", "banjar": "gula" },
  { "inggris": "news", "indo": "berita", "banjar": "habar" },
  { "inggris": "small", "indo": "kecil", "banjar": "halus" },
  { "inggris": "tasteless", "indo": "tawar", "banjar": "hambar" },
  { "inggris": "ghost", "indo": "hantu", "banjar": "hantu" },
  { "inggris": "charcoal", "indo": "arang", "banjar": "harang" },
  { "inggris": "curly", "indo": "keriting", "banjar": "ikal" },
  { "inggris": "tie", "indo": "ikat", "banjar": "ikat" },
  { "inggris": "tongue", "indo": "lidah", "banjar": "ilat" },
  { "inggris": "faithful", "indo": "beriman", "banjar": "iman" },
  { "inggris": "hold", "indo": "pegang", "banjar": "ingkut" },
  { "inggris": "fish", "indo": "ikan", "banjar": "iwak" },
  { "inggris": "rotten", "indo": "lapuk", "banjar": "jabuk" },
  { "inggris": "bad", "indo": "jahat", "banjar": "jahat" },
  { "inggris": "ginger", "indo": "jahe", "banjar": "jae" },
  { "inggris": "promise", "indo": "janji", "banjar": "janji" },
  { "inggris": "anchor", "indo": "jangkar", "banjar": "jangkar" },
  { "inggris": "beard", "indo": "jenggot", "banjar": "janggut" },
  { "inggris": "heart", "indo": "jantung", "banjar": "jantung" },
  { "inggris": "touch", "indo": "sentuh", "banjar": "japai" },
  { "inggris": "clear", "indo": "jelas", "banjar": "jelas" },
  { "inggris": "toilet", "indo": "jamban", "banjar": "jamban" },
  { "inggris": "tame", "indo": "patuh", "banjar": "jinak" },
  { "inggris": "honest", "indo": "jujur", "banjar": "jujur" },
  { "inggris": "glass", "indo": "kaca", "banjar": "kaca" },
  { "inggris": "peanut", "indo": "kacang", "banjar": "kacang" },
  { "inggris": "dark", "indo": "gelap", "banjar": "kadap" },
  { "inggris": "twin", "indo": "kembar", "banjar": "kambar" },
  { "inggris": "goat", "indo": "kambing", "banjar": "kambing" },
  { "inggris": "pineapple", "indo": "nenas", "banjar": "kanas" },
  { "inggris": "loose", "indo": "kendur", "banjar": "kandur" },
  { "inggris": "pocket", "indo": "kantung", "banjar": "kantong" },
  { "inggris": "cotton", "indo": "kapas", "banjar": "kapas" },
  { "inggris": "dry", "indo": "kering", "banjar": "karing" },
  { "inggris": "sack", "indo": "karung", "banjar": "karung" },
  { "inggris": "rough", "indo": "kasar", "banjar": "kasar" },
  { "inggris": "friend", "indo": "teman", "banjar": "kawal" },
  { "inggris": "marry", "indo": "kawin", "banjar": "kawin" },
  { "inggris": "bat", "indo": "kelelawar", "banjar": "kelelawar" },
  { "inggris": "fan", "indo": "kipas", "banjar": "kipas" },
  { "inggris": "left", "indo": "kiri", "banjar": "kiwa" },
  { "inggris": "frog", "indo": "katak", "banjar": "kodok" },
  { "inggris": "lazy", "indo": "malas", "banjar": "koler" },
  { "inggris": "pump", "indo": "pompa", "banjar": "kompa" },
  { "inggris": "horse", "indo": "kuda", "banjar": "kuda" },
  { "inggris": "relative", "indo": "saudara", "banjar": "kula" },
  { "inggris": "peel", "indo": "kupas", "banjar": "kupas" },
  { "inggris": "tangled", "indo": "kusut", "banjar": "kusut" },
  { "inggris": "knife", "indo": "pisau", "banjar": "lading" },
  { "inggris": "fast", "indo": "cepat", "banjar": "laju" },
  { "inggris": "gate", "indo": "pintu", "banjar": "lawang" },
  { "inggris": "withered", "indo": "layu", "banjar": "layu" },
  { "inggris": "wild", "indo": "liar", "banjar": "liar" },
  { "inggris": "knee", "indo": "lutut", "banjar": "lintuhut" },
  { "inggris": "cockroach", "indo": "kecoa", "banjar": "lipas" },
  { "inggris": "fold", "indo": "lipat", "banjar": "lipat" },
  { "inggris": "hole", "indo": "lubang", "banjar": "lobang" },
  { "inggris": "wound", "indo": "luka", "banjar": "luka" },
  { "inggris": "honey", "indo": "madu", "banjar": "madu" },
  { "inggris": "table", "indo": "meja", "banjar": "meja" },
  { "inggris": "dream", "indo": "mimpi", "banjar": "mimpi" },
  { "inggris": "dragon", "indo": "naga", "banjar": "naga" },
  { "inggris": "pus", "indo": "nanah", "banjar": "nanah" },
  { "inggris": "medicine", "indo": "obat", "banjar": "obat" },
  { "inggris": "torch", "indo": "obor", "banjar": "obor" },
  { "inggris": "leech", "indo": "lintah", "banjar": "pacat" },
  { "inggris": "stomach", "indo": "perut", "banjar": "parut" },
  { "inggris": "blind", "indo": "buta", "banjar": "picak" },
  { "inggris": "tree", "indo": "pohon", "banjar": "puhun" },
  { "inggris": "poison", "indo": "racun", "banjar": "racun" },
  { "inggris": "bed", "indo": "ranjang", "banjar": "ranjang" },
  { "inggris": "chain", "indo": "rantai", "banjar": "rantai" },
  { "inggris": "house", "indo": "rumah", "banjar": "rumah" },
  { "inggris": "face", "indo": "wajah", "banjar": "rupa" },
  { "inggris": "broken", "indo": "rusak", "banjar": "rusak" },
  { "inggris": "every", "indo": "setiap", "banjar": "saban" },
  { "inggris": "ant", "indo": "semut", "banjar": "samut" },
  { "inggris": "shame", "indo": "malu", "banjar": "supan" },
  { "inggris": "letter", "indo": "surat", "banjar": "surat" },
  { "inggris": "sharp", "indo": "tajam", "banjar": "tajam" },
  { "inggris": "pond", "indo": "kolam ikan", "banjar": "tambak" },
  { "inggris": "ward off", "indo": "tangkis", "banjar": "tangkis" },
  { "inggris": "fermented cassava", "indo": "tapai", "banjar": "tapai" },
  { "inggris": "slap", "indo": "tampar", "banjar": "tampar" },
  { "inggris": "fly", "indo": "terbang", "banjar": "tarabang" },
  { "inggris": "bright", "indo": "terang", "banjar": "tarang" },
  { "inggris": "pull", "indo": "tarik", "banjar": "tarik" },
  { "inggris": "fang", "indo": "taring", "banjar": "taring" },
  { "inggris": "eggplant", "indo": "terong", "banjar": "tarung" },
  { "inggris": "bet", "indo": "taruhan", "banjar": "taruh" },
  { "inggris": "laugh", "indo": "tertawa", "banjar": "tatawa" },
  { "inggris": "late", "indo": "terlambat", "banjar": "telat" },
  { "inggris": "accurate", "indo": "teliti", "banjar": "teliti" },
  { "inggris": "ear", "indo": "telinga", "banjar": "telinga" },
  { "inggris": "shoot", "indo": "tembak", "banjar": "tembak" },
  { "inggris": "slap", "indo": "tempeleng", "banjar": "tempeleng" },
  { "inggris": "kick", "indo": "tendang", "banjar": "tendang" },
  { "inggris": "mattress", "indo": "kasur", "banjar": "tilam" },
  { "inggris": "supine", "indo": "telentang", "banjar": "tilantang" },
  { "inggris": "bucket", "indo": "ember", "banjar": "timba" },
  { "inggris": "float", "indo": "mengapung", "banjar": "timbul" },
  { "inggris": "lame", "indo": "pincang", "banjar": "timpang" },
  { "inggris": "stay", "indo": "tinggal", "banjar": "tinggal" },
  { "inggris": "behavior", "indo": "tingkah", "banjar": "tingkah" },
  { "inggris": "cheat", "indo": "tipu", "banjar": "tipu" },
  { "inggris": "blow", "indo": "tiup", "banjar": "tiup" },
  { "inggris": "shop", "indo": "toko", "banjar": "toko" },
  { "inggris": "watch", "indo": "tonton", "banjar": "tonton" },
  { "inggris": "cover", "indo": "tutup", "banjar": "tudung" },
  { "inggris": "buy", "indo": "beli", "banjar": "tukar" },
  { "inggris": "hammer", "indo": "palu", "banjar": "tukul" },
  { "inggris": "leave", "indo": "berangkat", "banjar": "tulak" },
  { "inggris": "deaf", "indo": "tuli", "banjar": "tuli" },
  { "inggris": "write", "indo": "tulis", "banjar": "tulis" },
  { "inggris": "help", "indo": "tolong", "banjar": "tulung" },
  { "inggris": "blunt", "indo": "tumpul", "banjar": "tumpul" },
  { "inggris": "heap", "indo": "tumpuk", "banjar": "tuyuk" },
  { "inggris": "grey hair", "indo": "uban", "banjar": "uban" },
  { "inggris": "tip", "indo": "ujung", "banjar": "ujung" },
  { "inggris": "bite", "indo": "gigit", "banjar": "ukang" },
  { "inggris": "carve", "indo": "ukir", "banjar": "ukir" },
  { "inggris": "measure", "indo": "ukur", "banjar": "ukur" },
  { "inggris": "snake", "indo": "ular", "banjar": "ular" },
  { "inggris": "caterpillar", "indo": "ulat", "banjar": "ulat" },
  { "inggris": "bait", "indo": "umpan", "banjar": "umpan" },
  { "inggris": "follow", "indo": "ikut", "banjar": "umpat" },
  { "inggris": "i", "indo": "saya", "banjar": "unda" },
  { "inggris": "give", "indo": "beri", "banjar": "unjuk" },
  { "inggris": "swallow", "indo": "telan", "banjar": "untal" },
  { "inggris": "vein", "indo": "urat", "banjar": "urat" },
  { "inggris": "matter", "indo": "urusan", "banjar": "urus" },
  { "inggris": "massage", "indo": "pijat", "banjar": "urut" },
  { "inggris": "debt", "indo": "utang", "banjar": "utang" },
  { "inggris": "ring", "indo": "cincin", "banjar": "utas" },
  { "inggris": "or", "indo": "atau", "banjar": "utawa" },
  { "inggris": "uncle", "indo": "paman", "banjar": "uwa" },
  { "inggris": "tired", "indo": "capek", "banjar": "uyuh" },
  { "inggris": "flaw", "indo": "cela", "banjar": "wada" },
  { "inggris": "place", "indo": "tempat", "banjar": "wadah" },
  { "inggris": "cake", "indo": "kue", "banjar": "wadai" },
  { "inggris": "scrub", "indo": "lulur", "banjar": "wadak" },
  { "inggris": "sneeze", "indo": "bersin", "banjar": "wahin" },
  { "inggris": "steel", "indo": "baja", "banjar": "waja" },
  { "inggris": "obligatory", "indo": "wajib", "banjar": "wajib" },
  { "inggris": "guardian", "indo": "wali", "banjar": "wali" },
  { "inggris": "eight", "indo": "delapan", "banjar": "walu" },
  { "inggris": "eel", "indo": "belut", "banjar": "walut" },
  { "inggris": "brave", "indo": "berani", "banjar": "wani" },
  { "inggris": "monkey", "indo": "kera", "banjar": "warik" }
    

	
];

// Cek apakah LocalStorage bisa digunakan
function cekStorageTersedia() {
    try {
        localStorage.setItem('test', 'test');
        localStorage.removeItem('test');
        return true;
    } catch(e) {
        return false;
    }
}

// Ambil data terbaru
let daftarKata = dataAwal;
function muatDataTerbaru() {
    if (cekStorageTersedia()) {
        const dataLokal = localStorage.getItem('kamusData');
        if (dataLokal) {
            daftarKata = JSON.parse(dataLokal);
        } else {
            localStorage.setItem('kamusData', JSON.stringify(dataAwal));
            daftarKata = dataAwal;
        }
    }
}
muatDataTerbaru(); // Jalankan saat file dibaca

function simpanKeStorage() {
    if (cekStorageTersedia()) {
        localStorage.setItem('kamusData', JSON.stringify(daftarKata));
    }
}

// ================= KAMUS FEATURES =================
function cariKata() {
    const input = document.getElementById('inputCari').value.toLowerCase().trim();
    const hasilBox = document.getElementById('hasilKamus');
    
    if(!input) return;

    // Paksa ambil data paling baru sebelum mencari
    muatDataTerbaru();

    const ketemu = daftarKata.find(item => 
        (item.inggris && item.inggris.toLowerCase() === input) || 
        (item.indo && item.indo.toLowerCase() === input) || 
        (item.banjar && item.banjar.toLowerCase() === input)
    );

    hasilBox.style.display = "block";
    if (ketemu) {
        hasilBox.innerHTML = `
            <p><strong>Inggris:</strong> ${ketemu.inggris}</p>
            <p><strong>Indonesia:</strong> ${ketemu.indo}</p>
            <p><strong>Banjar:</strong> ${ketemu.banjar}</p>
        `;
    } else {
        hasilBox.innerHTML = `❌ Kata "<strong>${input}</strong>" tidak ditemukan di kamus.`;
    }
}

// ================= FLASHCARD FEATURES =================
let indeksKartuSekarang = 0;

function updateFlashcard() {
    const card = document.getElementById('flashcard');
    if(!card) return; 
    
    card.classList.remove('flipped');
    
    setTimeout(() => {
        if(daftarKata.length === 0) {
            document.getElementById('cardFront').textContent = "Kosong";
            document.getElementById('cardBack').innerHTML = "Belum ada kata";
            return;
        }
        document.getElementById('cardFront').textContent = daftarKata[indeksKartuSekarang].inggris;
        document.getElementById('cardBack').innerHTML = `
            <span style="font-size:18px;">${daftarKata[indeksKartuSekarang].indo}</span><br>
            <span style="font-size:18px; color:#d63031;"> ${daftarKata[indeksKartuSekarang].banjar}</span>
        `;
    }, 150);
}

function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

function nextCard() {
    muatDataTerbaru();
    if(daftarKata.length === 0) return;
    indeksKartuSekarang = (indeksKartuSekarang + 1) % daftarKata.length;
    updateFlashcard();
}

function prevCard() {
    muatDataTerbaru();
    if(daftarKata.length === 0) return;
    indeksKartuSekarang = (indeksKartuSekarang - 1 + daftarKata.length) % daftarKata.length;
    updateFlashcard();
}

// ================= QUIZ FEATURES =================
let jawabanBenarKuis = "";

function acakKuis() {
    const pertanyannEl = document.getElementById('pertanyaanKuis');
    if(!pertanyannEl) return;

    document.getElementById('feedbackKuis').textContent = "";
    muatDataTerbaru();

    if(daftarKata.length === 0) {
        pertanyannEl.textContent = "Silakan tambah kata terlebih dahulu di menu Admin.";
        for(let i=0; i<3; i++) document.getElementById(`opt${i}`).style.display = "none";
        return;
    }

    const kataSoal = daftarKata[Math.floor(Math.random() * daftarKata.length)];
    pertanyannEl.textContent = `Apa bahasa Banjar dari kata: "${kataSoal.inggris}"?`;
    jawabanBenarKuis = kataSoal.banjar;

    let pilihan = [kataSoal.banjar];
    while(pilihan.length < Math.min(3, daftarKata.length)) {
        let opsiAcak = daftarKata[Math.floor(Math.random() * daftarKata.length)].banjar;
        if(!pilihan.includes(opsiAcak)) {
            pilihan.push(opsiAcak);
        }
    }
    pilihan.sort(() => Math.random() - 0.5);

    for(let i=0; i<3; i++) {
        const btn = document.getElementById(`opt${i}`);
        if(pilihan[i]) {
            btn.style.display = "block";
            btn.textContent = pilihan[i];
        } else {
            btn.style.display = "none";
        }
    }
}

function cekJawaban(indeksOpsi) {
    const tombolDiklik = document.getElementById(`opt${indeksOpsi}`).textContent;
    const feedback = document.getElementById('feedbackKuis');

    if(tombolDiklik === jawabanBenarKuis) {
        feedback.textContent = "🎉 Bujur banar! (Betul sekali)";
        feedback.style.color = "green";
    } else {
        feedback.textContent = `❌ Luput! Jawaban nang bujur: ${jawabanBenarKuis}`;
        feedback.style.color = "red";
    }
}

// ================= ADMIN FEATURES =================
function tambahKata(event) {
    event.preventDefault();
    muatDataTerbaru();

    const inggris = document.getElementById('kataInggris').value.trim();
    const indo = document.getElementById('kataIndo').value.trim();
    const banjar = document.getElementById('kataBanjar').value.trim();

    if(!inggris || !indo || !banjar) return;

    daftarKata.push({ inggris, indo, banjar });
    simpanKeStorage();
    
    document.getElementById('formAdmin').reset();
    tampilkanDaftarAdmin();
    alert("Kata berhasil disimpan!");
}

function hapusKata(indeks) {
    muatDataTerbaru();
    daftarKata.splice(indeks, 1);
    simpanKeStorage();
    tampilkanDaftarAdmin();
}

function tampilkanDaftarAdmin() {
    const listEl = document.getElementById('daftarKataAdmin');
    if(!listEl) return;

    muatDataTerbaru();
    listEl.innerHTML = "";
    daftarKata.forEach((item, index) => {
        listEl.innerHTML += `
            <li>
                <span><strong>${item.inggris}</strong> = ${item.indo} (${item.banjar})</span>
                <button onclick="hapusKata(${index})" style="background-color:#e74c3c; padding:5px 10px; font-size:12px; margin-left:10px;">Hapus</button>
            </li>`;
    });
}

// ================= INISIALISASI AWAL =================
window.onload = function() {
    // Fungsi untuk mengacak urutan isi array daftarKata (Algoritma Fisher-Yates)
    for (let i = daftarKata.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        // Tukar posisi kata
        [daftarKata[i], daftarKata[j]] = [daftarKata[j], daftarKata[i]];
    }

    // Setelah data diacak, baru tampilkan ke Flashcard dan Kuis
    indeksKartuSekarang = 0; // Tetap mulai dari indeks 0, tapi katanya sudah acak
    updateFlashcard();
    acakKuis();
};

// ================= SINKRONISASI OTOMATIS ANTAR HALAMAN =================
window.addEventListener('storage', function(event) {
    if (event.key === 'kamusData') {
        muatDataTerbaru();
        if (document.getElementById('flashcard')) {
            indeksKartuSekarang = 0;
            updateFlashcard();
            acakKuis();
        }
    }
});