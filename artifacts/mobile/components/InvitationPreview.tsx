import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { Invitation } from '@/context/InvitationsContext';
import { THEMES } from '@/constants/themes';

interface Props {
  invitation: Invitation;
}

/** Decorative divider with dots + diamond */
function OrnamentDivider({ color }: { color: string }) {
  return (
    <View style={styles.ornament}>
      <View style={[styles.ornamentLine, { backgroundColor: color + '40' }]} />
      <View style={[styles.ornamentDot, { backgroundColor: color + '80' }]} />
      <View style={[styles.ornamentDot, { backgroundColor: color }]} />
      <View style={[styles.ornamentDiamond, { borderColor: color + 'CC' }]} />
      <View style={[styles.ornamentDot, { backgroundColor: color }]} />
      <View style={[styles.ornamentDot, { backgroundColor: color + '80' }]} />
      <View style={[styles.ornamentLine, { backgroundColor: color + '40' }]} />
    </View>
  );
}

/** Corner ornament placed absolutely */
function CornerFleur({ color, style }: { color: string; style: object }) {
  return (
    <Text style={[styles.cornerFleur, { color: color + '50' }, style]}>✦</Text>
  );
}

export default function InvitationPreview({ invitation }: Props) {
  const theme = THEMES[invitation.theme];

  return (
    <LinearGradient
      colors={[theme.gradient[0], theme.gradient[1], theme.gradient[2]]}
      style={styles.container}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.85, y: 1 }}
    >
      {/* Background radial glows for depth */}
      <View style={[styles.bgGlow1, { backgroundColor: theme.accent }]} />
      <View style={[styles.bgGlow2, { backgroundColor: theme.accent }]} />

      {/* Corner flourishes */}
      <CornerFleur color={theme.accent} style={styles.cornerTL} />
      <CornerFleur color={theme.accent} style={styles.cornerTR} />
      <CornerFleur color={theme.accent} style={styles.cornerBL} />
      <CornerFleur color={theme.accent} style={styles.cornerBR} />

      {/* Outer border frame */}
      <View style={[styles.outerFrame, { borderColor: theme.accent + '35' }]}>
        {/* Inner border frame */}
        <View style={[styles.innerFrame, { borderColor: theme.accent + '18' }]}>

          {/* ── Top crest section ── */}
          <View style={styles.crestSection}>
            {/* Decorative lines above icon */}
            <View style={styles.crestLines}>
              <View style={[styles.crestLine, styles.crestLineLong, { backgroundColor: theme.accent + '40' }]} />
              <View style={[styles.crestLine, styles.crestLineMid, { backgroundColor: theme.accent + '60' }]} />
              <View style={[styles.crestLine, styles.crestLineShort, { backgroundColor: theme.accent + '80' }]} />
            </View>

            {/* Icon badge */}
            <View style={[styles.iconRing, { borderColor: theme.accent + '60' }]}>
              <View style={[styles.iconRingInner, { borderColor: theme.accent + '35' }]}>
                <LinearGradient
                  colors={[theme.accent + '38', theme.accent + '15', 'transparent']}
                  style={styles.iconGrad}
                >
                  <Ionicons name={theme.icon} size={32} color={theme.accent} />
                </LinearGradient>
              </View>
            </View>

            {/* Category chip */}
            <View style={[styles.categoryChip, { backgroundColor: theme.accent + '18', borderColor: theme.accent + '45' }]}>
              <Text style={[styles.categoryText, { color: theme.accent }]}>
                ✦ {theme.name.toUpperCase()} ✦
              </Text>
            </View>
          </View>

          <OrnamentDivider color={theme.accent} />

          {/* ── Headline ── */}
          <Text style={[styles.headline, { color: theme.subtext }]}>
            — Sizi dəvət edirik —
          </Text>

          {/* ── Event title ── */}
          <Text style={[styles.eventTitle, { color: theme.text }]}>
            {invitation.title || 'Tədbir Adı'}
          </Text>

          <OrnamentDivider color={theme.accent} />

          {/* ── Details block ── */}
          <View style={[styles.detailsCard, { backgroundColor: theme.accent + '0C', borderColor: theme.accent + '25' }]}>
            {invitation.hostName ? (
              <DetailRow icon="person-outline" label="Ev sahibi" value={invitation.hostName} theme={theme} />
            ) : null}
            {(invitation.date || invitation.time) ? (
              <DetailRow
                icon="calendar-outline"
                label="Zaman"
                value={[invitation.date, invitation.time].filter(Boolean).join(' · ')}
                theme={theme}
              />
            ) : null}
            {invitation.location ? (
              <DetailRow icon="location-outline" label="Məkan" value={invitation.location} theme={theme} />
            ) : null}
          </View>

          {/* ── Description ── */}
          {invitation.description ? (
            <View style={[styles.descBox, { borderColor: theme.accent + '20' }]}>
              <Text style={[styles.descText, { color: theme.subtext }]}>
                ❝ {invitation.description} ❞
              </Text>
            </View>
          ) : null}

          {/* ── RSVP seal ── */}
          <View style={styles.rsvpSection}>
            <OrnamentDivider color={theme.accent} />
            <View style={[styles.rsvpSeal, { borderColor: theme.accent + '50' }]}>
              <LinearGradient
                colors={[theme.accent + '20', theme.accent + '08']}
                style={styles.rsvpSealGrad}
              >
                <Text style={[styles.rsvpLine1, { color: theme.accent }]}>✦ ✦ ✦</Text>
                <Text style={[styles.rsvpLine2, { color: theme.text }]}>Sizi görməyi</Text>
                <Text style={[styles.rsvpLine2, { color: theme.text }]}>ümid edirik</Text>
                <Text style={[styles.rsvpLine1, { color: theme.accent }]}>✦ ✦ ✦</Text>
              </LinearGradient>
            </View>
          </View>

        </View>
      </View>
    </LinearGradient>
  );
}

function DetailRow({
  icon,
  label,
  value,
  theme,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string;
  theme: (typeof THEMES)[keyof typeof THEMES];
}) {
  return (
    <View style={styles.detailRow}>
      <View style={[styles.detailIconWrap, { backgroundColor: theme.accent + '20' }]}>
        <Ionicons name={icon} size={12} color={theme.accent} />
      </View>
      <Text style={[styles.detailLabel, { color: theme.subtext }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: theme.text }]} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 26,
    padding: 16,
    overflow: 'hidden',
  },
  bgGlow1: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    top: -120,
    right: -60,
    opacity: 0.07,
  },
  bgGlow2: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    bottom: -80,
    left: -40,
    opacity: 0.05,
  },
  cornerFleur: {
    position: 'absolute',
    fontSize: 22,
    zIndex: 1,
  },
  cornerTL: { top: 20, left: 20 },
  cornerTR: { top: 20, right: 20 },
  cornerBL: { bottom: 20, left: 20 },
  cornerBR: { bottom: 20, right: 20 },
  outerFrame: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 6,
  },
  innerFrame: {
    borderWidth: 1,
    borderRadius: 11,
    padding: 22,
    alignItems: 'center',
    gap: 16,
  },
  crestSection: {
    alignItems: 'center',
    gap: 12,
    width: '100%',
  },
  crestLines: {
    alignItems: 'center',
    gap: 4,
  },
  crestLine: {
    height: 1,
  },
  crestLineLong: { width: 80 },
  crestLineMid: { width: 50 },
  crestLineShort: { width: 26 },
  iconRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconRingInner: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
  },
  iconGrad: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
  ornament: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 5,
  },
  ornamentLine: {
    flex: 1,
    height: 1,
  },
  ornamentDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
  },
  ornamentDiamond: {
    width: 8,
    height: 8,
    borderWidth: 1.5,
    transform: [{ rotate: '45deg' }],
  },
  headline: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 2,
    fontStyle: 'italic',
  },
  eventTitle: {
    fontSize: 30,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  detailsCard: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  detailIconWrap: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  detailLabel: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    width: 54,
    lineHeight: 22,
  },
  detailValue: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    flex: 1,
    lineHeight: 20,
  },
  descBox: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  descText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  rsvpSection: {
    width: '100%',
    alignItems: 'center',
    gap: 14,
  },
  rsvpSeal: {
    borderWidth: 1.5,
    borderRadius: 14,
    overflow: 'hidden',
    width: '80%',
  },
  rsvpSealGrad: {
    alignItems: 'center',
    paddingVertical: 14,
    gap: 4,
  },
  rsvpLine1: {
    fontSize: 12,
    letterSpacing: 5,
  },
  rsvpLine2: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 0.5,
  },
});
