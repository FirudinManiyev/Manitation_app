# Manitation 💌

**Manitation** — Azərbaycan dilinin gözəlliyini əks etdirən peşəkar mobil dəvətnamə yaratma tətbiqi.

---

## Haqqında

Manitation, istifadəçilərə müxtəlif tədbirlər üçün gözəl, mövzuya uyğun dəvətnamələr yaratmağa, önizlərməyə və dostları ilə paylaşmağa imkan verən Expo React Native tətbiqidir. Bütün məlumatlar cihazda saxlanılır — heç bir server tələb olunmur.

---

## Xüsusiyyətlər

- 🎨 **11 unikal mövzu** — Bayram, Toy, Ad Günü, İldönümü, Toplanış, Mezuniyyət, Bağça, Korporativ, Vida, Yeni İl, Körpə Ziyafəti
- 📅 **Native tarix/saat seçici** — iOS-da spinner modal, Android-də sistem dialoqu
- 🖼️ **Şəkil kimi paylaş** — Dəvətnamə PNG formatında çəkilib paylaşılır
- 💾 **Offline saxlama** — AsyncStorage ilə cihazda saxlanılır, internet bağlantısı lazım deyil
- ✏️ **Tam CRUD** — Dəvətnamə yarat, redaktə et, sil
- 🌙 **Qaranlıq/İşıqlı rejim** — Sistem temasına uyğunlaşır
- ✨ **Giriş animasiyası** — Tətbiq açılışında Manitation loqosu animasiyası

---

## Mövzular

| Açar | Ad | Rəng |
|------|----|------|
| `celebration` | Bayram | Qızılı |
| `wedding` | Toy | Çəhrayı |
| `birthday` | Ad Günü | Pembe-bənövşəyi |
| `anniversary` | İldönümü | Gülab |
| `gathering` | Toplanış | Bənövşəyi |
| `graduation` | Mezuniyyət | Firuzəyi |
| `garden` | Bağça | Yaşıl |
| `corporate` | Korporativ | Mavi |
| `farewell` | Vida | Gümüş |
| `newyear` | Yeni İl | Sarı-qızılı |
| `babyshower` | Körpə Ziyafəti | Göy mavi |

---

## Texniki Stack

| Texnologiya | İstifadə |
|------------|---------|
| **Expo SDK 54** | Əsas platforma |
| **Expo Router 6** | Ekran naviqasiyası (Stack) |
| **React Native Reanimated 4** | Animasiyalar |
| **AsyncStorage** | Lokal saxlama |
| **react-native-view-shot** | PNG çəkilişi |
| **expo-sharing** | Paylaşma |
| **expo-linear-gradient** | Gradient fondlar |
| **@expo/vector-icons (Ionicons)** | İkonlar |
| **@expo-google-fonts/inter** | Şriftlər |

---

## Quraşdırma

### Tələblər

- Node.js 18+
- pnpm 9+
- Expo Go (iOS/Android) və ya simulyator

### Başlatma

```bash
# Asılılıqları yükləyin
pnpm install

# Tətbiqi başladın
pnpm --filter @workspace/mobile run dev
```

Expo Go tətbiqini açıb QR kodu skan edin.

---

## Qovluq Strukturu

```
artifacts/mobile/
├── app/
│   ├── _layout.tsx          # Kök layout, font yükləmə, splash animasiya
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Tab konfiqurasyonu (gizli)
│   │   └── index.tsx        # Ana ekran — dəvətnamə siyahısı
│   ├── create.tsx           # Yaratma/redaktə formu
│   └── preview/[id].tsx     # Önizləmə və paylaşma ekranı
├── components/
│   ├── InvitationCard.tsx   # Siyahı kartı
│   ├── InvitationPreview.tsx # Dəvətnamə kartı (paylaşılan şəkil)
│   ├── ThemeSelector.tsx    # Mövzu seçici
│   ├── DateTimeInput.tsx    # Cross-platform tarix/saat seçici
│   └── SplashAnimation.tsx  # Giriş animasiyası
├── constants/
│   ├── themes.ts            # 11 mövzu tərifi
│   └── colors.ts            # Rəng tokenları (açıq/tünd rejim)
├── context/
│   └── InvitationsContext.tsx # CRUD + AsyncStorage
└── hooks/
    └── useColors.ts         # Rəng rejiminə uyğun token hook-u
```

---

## İstifadə Qaydası

1. **Ana ekran** — Bütün dəvətnamələr kart kimi göstərilir. Sağ alt küncündəki `+` düyməsini basın.
2. **Yaratma** — Tədbir adı, ev sahibi, tarix, yer, açıqlama doldurun, mövzu seçin, "Saxla" basın.
3. **Önizləmə** — Dəvətnamə lüks kart kimi göstərilir. "Şəkil kimi Paylaş" düyməsi ilə PNG paylaşın.
4. **Redaktə/Silmə** — Önizləmə ekranında kalem (✏️) və ya zibil (🗑️) ikonlarından istifadə edin.

---

## Müəllif

**Firudin Maniyev**

---

## Lisenziya

Bu layihə şəxsi istifadə üçündür.
