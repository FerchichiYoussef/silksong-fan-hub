// Which authored sigil stands for each arsenal entry (see Emblem.jsx).
const BY_ID = {
  needle: 'needle', bind: 'heart', 'needle-clash': 'cross', silkspear: 'spear', 'thread-storm': 'storm',
  'cross-stitch': 'spool', sharpdart: 'dart', 'rune-rage': 'rune', 'straight-pin': 'pin', 'magma-bell': 'bell',
  compass: 'compass', 'hunter-crest': 'crest', 'reaper-crest': 'scythe', 'wanderer-crest': 'blades',
  'swift-step': 'step', 'cling-grip': 'claw', needolin: 'note', 'drifters-cloak': 'cloak', clawline: 'hook',
  'faydown-cloak': 'wing', 'silk-soar': 'rise',
};

export function sigilFor(item) {
  return BY_ID[item.id] ?? 'thread';
}
