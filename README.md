# Manitation 💌

> Azərbaycan dilinin gözəlliyini əks etdirən peşəkar mobil dəvətnamə yaratma tətbiqi

<div align="center">

![Manitation](artifacts/mobile/assets/images/icon.png)

**Gözəl dəvətnamələr yaradın, sevdiklərinizlə paylaşın.**

[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?style=flat&logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?style=flat&logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript)](https://typescriptlang.org)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=flat&logo=pnpm)](https://pnpm.io)

</div>

---

## Haqqında

**Manitation** — iOS və Android üçün premium Expo React Native tətbiqidir. İstifadəçilər müxtəlif tədbirlər üçün gözəl, mövzuya uyğun dəvətnamələr yaradır, real vaxt önizləməsini görür və PNG şəkli kimi paylaşır. Bütün məlumatlar cihazda saxlanılır — heç bir server, heç bir bulud tələb olunmur.

---

## Ekran Görüntüləri

| Ana Ekran | Dəvətnamə Kartı | Önizləmə |
|-----------|-----------------|---------|
| Dəvətnamə siyahısı, mövzu gradientləri ilə kart sırası | Lüks tam-gradient kart dizaynı, mövzu rəngləri | Çərçivəli, ornamentli, ornamental lüks dəvətnamə |

> 📱 Tətbiq yalnız **tünd tema** ilə işləyir — cihazın sistem temasından asılı olmayaraq.

---

## Xüsusiyyətlər

- 🎨 **11 unikal mövzu** — Bayram, Toy, Ad Günü, İldönümü, Toplanış, Mezuniyyət, Bağça, Korporativ, Vida, Yeni İl, Körpə Ziyafəti
- 📅 **Native tarix/saat seçici** — iOS-da spinner modal, Android-də sistem dialoqu; web-də mətn inputu
- 🖼️ **PNG paylaşma** — `react-native-view-shot` ilə PNG çəkilir, `expo-sharing` ilə paylaşılır
- 💾 **Tam offline** — AsyncStorage, internet bağlantısı tələb olunmur
- ✏️ **CRUD** — Dəvətnamə yarat, redaktə et, sil
- 🌙 **Həmişə tünd tema** — Plum + qızılı premium rəng palitesi
- ✨ **Giriş animasiyası** — React Native Reanimated 4 ilə hazırlanmış splash

---

## Mövzular

| Açar | Azərbaycan adı | Rəng |
|------|---------------|------|
| `celebration` | Bayram | 🟡 Qızılı |
| `wedding` | Toy | 🩷 Çəhrayı |
| `birthday` | Ad Günü | 💜 Bənövşəyi-pembe |
| `anniversary` | İldönümü | 🌹 Gülab |
| `gathering` | Toplanış | 💙 Bənövşəyi |
| `graduation` | Mezuniyyət | 🩵 Firuzəyi |
| `garden` | Bağça | 💚 Yaşıl |
| `corporate` | Korporativ | 🔵 Mavi |
| `farewell` | Vida | 🩶 Gümüş |
| `newyear` | Yeni İl | 🌟 Sarı-qızılı |
| `babyshower` | Körpə Ziyafəti | 🩦 Göy mavi |

---

## Texniki Stack

| Texnologiya | Versiya | İstifadə |
|------------|---------|---------|
| **Expo** | SDK 54 | Əsas platforma |
| **Expo Router** | 6.x | Stack naviqasiyası |
| **React Native Reanimated** | 4.x | Animasiyalar (New Arch) |
| **AsyncStorage** | 2.x | Lokal saxlama |
| **react-native-view-shot** | 4.x | PNG şəkil çəkilişi |
| **expo-sharing** | 14.x | Native paylaşma dialoqu |
| **expo-linear-gradient** | 15.x | Gradient fondlar |
| **@expo/vector-icons** | 15.x | Ionicons ikonları |
| **@expo-google-fonts/inter** | — | Inter şrift ailəsi |
| **expo-font** | 14.x | Şrift yükləmə (icon fix) |

---

## Quraşdırma

### Tələblər

- **Node.js** 18 və ya daha yeni
- **pnpm** 9+
- **Expo Go** (iOS App Store / Google Play) və ya simulator

### Addımlar

```bash
# Reponu klonlayın
git clone <repo-url>
cd <repo-qovluğu>

# Bütün asılılıqları yükləyin (pnpm workspace)
pnpm install

# Expo dev server-i başladın
pnpm --filter @workspace/mobile run dev
```

Expo Go tətbiqini açıb terminalda görünən QR kodu skan edin.

---

## Layihə Strukturu

Bu layihə **pnpm workspace** monorepo-dur:

```
/
├── artifacts/
│   ├── mobile/               # 📱 Manitation Expo tətbiqi
│   │   ├── app/
│   │   │   ├── _layout.tsx   # Kök layout, font yükləmə, splash
│   │   │   ├── (tabs)/
│   │   │   │   └── index.tsx # Ana ekran — dəvətnamə siyahısı
│   │   │   ├── create.tsx    # Yaratma/redaktə formu
│   │   │   └── preview/[id].tsx # Önizləmə + paylaşma
│   │   ├── components/
│   │   │   ├── InvitationCard.tsx    # Siyahı kartı (gradient)
│   │   │   ├── InvitationPreview.tsx # Lüks dəvətnamə kartı
│   │   │   ├── ThemeSelector.tsx     # Horizontal mövzu seçici
│   │   │   ├── DateTimeInput.tsx     # Cross-platform picker
│   │   │   └── SplashAnimation.tsx   # Giriş animasiyası
│   │   ├── constants/
│   │   │   ├── themes.ts     # 11 mövzu (gradient, accent, icon)
│   │   │   └── colors.ts     # Rəng tokenları (tünd palitra)
│   │   ├── context/
│   │   │   └── InvitationsContext.tsx # AsyncStorage CRUD
│   │   ├── hooks/
│   │   │   └── useColors.ts  # Həmişə tünd rəng tokenları
│   │   └── metro.config.js   # pnpm symlink + watchFolders fix
│   └── api-server/           # 🔌 Express API (gələcək genişlənmə)
├── packages/                 # 📦 Paylaşılan kitabxanalar
├── pnpm-workspace.yaml
└── README.md                 # 👈 Bu fayl
```

---

## İstifadə Qaydası

### Dəvətnamə Yaratmaq

1. Ana ekranda `+` düyməsini basın (və ya boş vəziyyət düyməsini)
2. Formu doldurun:
   - **Tədbir adı** *(məcburi)*
   - **Ev sahibi** *(məcburi)*
   - Tarix, saat, yer *(isteğe bağlı)*
   - Açıqlama / şəxsi mesaj *(isteğe bağlı)*
3. Mövzu seçin (11 seçim)
4. **Saxla** basın

### Paylaşmaq

Önizləmə ekranında **"Şəkil kimi Paylaş"** düyməsini basın — dəvətnamə PNG formatında native sistem paylaşma dialoqu vasitəsilə göndərilir.

### Redaktə / Silmə

Önizləmə ekranında ✏️ (redaktə) və ya 🗑️ (sil) düymələrini istifadə edin.

---

## Texniki Qeydlər

### pnpm Monorepo + Metro Bundler

`metro.config.js` xüsusi konfiqrasiya tələb edir ki, Metro `@expo/vector-icons` kimi paketlərin font fayllarını pnpm-in simlink strukturunda tapa bilsin:

```js
config.resolver.unstable_enableSymlinks = true;
config.resolver.nodeModulesPaths = [...];
config.watchFolders = [monorepoRoot];
```

### Platform-spesifik Fayllar

`DateTimeInput` cross-platform dizayn nümunəsindən istifadə edir:

| Fayl | İstifadə |
|------|---------|
| `DateTimeInput.native.tsx` | iOS (modal spinner) + Android (sistem dialoqu) |
| `DateTimeInput.web.tsx` | Veb (mətn inputu) |
| `DateTimeInput.tsx` | Yalnız TypeScript tipi üçün re-export |

### Şrift Yükləmə

`useFonts` birbaşa `expo-font`-dan idxal edilir (Google Fonts paketindən yox). `Ionicons.font` Metro-nun simlink həllinə ehtiyac duyur — buna görə `metro.config.js`-də `unstable_enableSymlinks: true` tənzimlənib.

### Məcburi Tünd Tema

Tətbiq həmişə tünd (plum + qızılı) palitrasından istifadə edir — `useColors()` hook-u `useColorScheme()` nəticəsindən asılı olmayaraq həmişə `colors.dark` qaytarır. `app.json`-da da `"userInterfaceStyle": "dark"` qoyulub.

---

## Müəllif

**Firudin Maniyev**

---

## Lisenziya

Bu layihə şəxsi istifadə üçündür.
