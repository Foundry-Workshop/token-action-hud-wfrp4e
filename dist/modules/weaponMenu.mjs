import {testOptions} from "./actionHelpers.mjs";

const EQUIPPABLE = ['weapon', 'armour', 'forien-armoury.grimoire'];
const ITEM_ACTIONS = ['combatWeapon', 'item'];

const getAction = (hudManager, target) => hudManager.actionHandler.availableActions?.get(target.dataset.actionId);

/**
 * Right-click menu entries for equipping, reloading and choosing ammunition.
 * TAH Core asks for them on every render, also when there is no actor because several tokens are selected.
 */
export function addWeaponMenu(items, hudManager) {
  const getItem = target => {
    if (!ITEM_ACTIONS.includes(getAction(hudManager, target)?.system?.actionType)) return null;
    return hudManager.actor?.items.get(target.dataset.actionId) ?? null;
  };

  const add = (label, icon, visible, onClick) => items.push({
    label,
    icon: `<i class='fa-solid ${icon}'></i>`,
    visible: target => {
      const item = getItem(target);
      return !!item && !!visible(item);
    },
    onClick: (event, target) => onClick(getItem(target))
  });
  const localize = key => game.i18n.localize(`tokenActionHud.wfrp4e.context.${key}`);

  const isEquippable = item => EQUIPPABLE.includes(item.type);
  const canUseOffhand = item => item.type === 'weapon' && !item.system.twohanded.value && item.actor.noOffhand;
  const isLoadable = item => item.type === 'weapon' && item.system.isRanged && !!item.system.loading;

  add(localize('equip'), 'fa-hand', item => isEquippable(item) && !item.system.isEquipped, toggleEquip);
  add(localize('equipOffhand'), 'fa-hand fa-flip-horizontal', canUseOffhand, equipOffhand);
  add(localize('mainHand'), 'fa-hand', item => item.type === 'weapon' && item.system.isEquipped && item.system.offhand.value,
    item => item.update({'system.offhand.value': false}));
  add(localize('unequip'), 'fa-xmark', item => isEquippable(item) && item.system.isEquipped, toggleEquip);

  add(localize('reload'), 'fa-rotate-right', item => isLoadable(item) && !item.system.loaded.value, reload);
  add(localize('setLoaded'), 'fa-circle-dot', item => isLoadable(item) && item.system.loaded.amt < item.system.loaded.max,
    item => item.update({'system.loaded': {value: true, amt: item.system.loaded.max}}));
  add(localize('setUnloaded'), 'fa-circle-xmark', item => isLoadable(item) && item.system.loaded.value,
    item => item.update({'system.loaded': {value: false, amt: 0}}));

  // Ammunition can be chosen both from the weapon and from the ammunition.
  for (const weapon of hudManager.actor?.itemTypes.weapon ?? []) {
    if (!weapon.system.isRanged || !weapon.system.consumesAmmo.value) continue;
    const isUnused = ammo => weapon.system.currentAmmo.value !== ammo._id;

    for (const ammo of weapon.system.ammoList) {
      const use = () => weapon.update({'system.currentAmmo.value': ammo._id});
      add(game.i18n.format('tokenActionHud.wfrp4e.context.useAmmo', {ammo: ammo.name}), 'fa-bullseye',
        item => item.id === weapon.id && isUnused(ammo), use);
      add(game.i18n.format('tokenActionHud.wfrp4e.context.useInWeapon', {weapon: weapon.name}), 'fa-gun',
        item => item.id === ammo._id && isUnused(ammo), use);
    }
  }
}

/** TAH Core opens the menu on every right click of an action that has one, but Ctrl + right click damages a weapon. */
export function keepDamageShortcut(hud) {
  for (const button of hud.element.querySelectorAll('[data-part="actionButton"]')) {
    const system = getAction(hud.hudManager, button)?.system;
    if (system?.actionType !== 'combatWeapon' || !system.canDamage) continue;
    button.addEventListener('pointerdown', event => {
      button.dataset.hasContextMenu = String(!event.ctrlKey);
    });
  }
}

async function toggleEquip(item) {
  if (!item.system.isEquipped && !item.system.canEquip) {
    return ui.notifications.error('ErrorLimitedWeapons', {localize: true});
  }
  return item.system.toggleEquip();
}

async function equipOffhand(item) {
  if (!item.system.isEquipped) await toggleEquip(item);
  // Equipping resets the hand, so this has to come second.
  if (item.system.isEquipped) await item.update({'system.offhand.value': true});
}

/** The system tracks reloading as an extended test, created when the weapon is emptied. */
async function reload(weapon) {
  // Read first, as the keys may be released by the time the test exists.
  const options = {...testOptions(), appendTitle: ` - ${game.i18n.localize('ITEM.Reloading')}`};
  const {ammo, consumesAmmo, ammunitionGroup} = weapon.system;
  const needsAmmo = consumesAmmo.value && ammunitionGroup.value && ammunitionGroup.value !== 'none';
  if (needsAmmo && !ammo?.system.quantity.value) {
    return ui.notifications.error('ErrorNoAmmo', {localize: true});
  }

  const actor = weapon.actor;
  const getTest = () => actor.items.get(weapon.getFlag('wfrp4e', 'reloading'));
  if (!getTest()) await actor.checkReloadExtendedTest(weapon, actor);

  // The system reads the scripts of the ammunition, and fails if there is none.
  if (ammo) Object.assign(options, {reload: true, weapon});
  return actor.setupExtendedTest(getTest(), options);
}
