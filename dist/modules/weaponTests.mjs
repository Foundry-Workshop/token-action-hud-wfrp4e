import {testOptions} from "./actionHelpers.mjs";

/** Whoever makes the tests of an actor: for a vehicle, a passenger the user chooses. */
export async function chooseRoller(actor) {
  return actor.type === 'vehicle' ? actor.system.passengers.choose() : actor;
}

export async function attack(weapon) {
  const {actor, system} = weapon;
  if (system.isRanged && system.loading && !system.loaded.value) {
    ui.notifications.info('ErrorNotLoaded', {localize: true});
    return reload(weapon);
  }

  const options = testOptions();
  if (actor.type === 'vehicle') {
    options.vehicle = actor.isToken ? {token: actor.token.id, scene: actor.token.parent.id} : {actor: actor.id};
    options.ammo = actor.itemTags.ammunition;
  }
  const roller = await chooseRoller(actor);
  const test = await roller?.setupWeapon(weapon, options);
  return test?.roll();
}

/** The system tracks reloading as an extended test, created when the weapon is emptied. */
export async function reload(weapon) {
  // Read first, as the keys may be released by the time the test exists.
  const options = {...testOptions(), appendTitle: ` - ${game.i18n.localize('ITEM.Reloading')}`};
  const {ammo, consumesAmmo, ammunitionGroup} = weapon.system;
  const needsAmmo = consumesAmmo.value && ammunitionGroup.value && ammunitionGroup.value !== 'none';
  if (needsAmmo && !ammo?.system.quantity.value) {
    return ui.notifications.error('ErrorNoAmmo', {localize: true});
  }

  const roller = await chooseRoller(weapon.actor);
  if (!roller) return;
  const getTest = () => weapon.actor.items.get(weapon.getFlag('wfrp4e', 'reloading'));
  if (!getTest()) await weapon.actor.checkReloadExtendedTest(weapon, roller);

  // The system reads the scripts of the ammunition, and fails if there is none.
  if (ammo) Object.assign(options, {reload: true, weapon});
  return roller.setupExtendedTest(getTest(), options);
}
