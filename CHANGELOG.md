# Changelog

## Unreleased
* Added support for vehicles: weapons, crew roles, crew tests, extended tests, Toughness, morale, Manann's Mood, traits, modifications, cargo and conditions. Weapons and extended tests ask which passenger makes the test
* Clicking an unloaded weapon now always rolls its reload test, where the first click sometimes only created it
* Right-clicking a weapon, armour or grimoire now lets you equip and unequip it, and choose the hand a weapon is held in
* Right-clicking a ranged weapon now lets you choose its ammunition, reload it, and set it as loaded or unloaded. Ammunition can also be assigned by right-clicking it in the inventory
* Weapons in the Combat tab now open that menu instead of their sheet, which is one of its entries. `Ctrl` + Right Click still damages them
* Ranged weapons show how much ammunition is left, and repeaters how many shots are loaded

## v3.4.0
* Group Advantage: the Trick test is no longer titled Batter, Additional Effort only accepts whole numbers, and effects show their icon again (thanks to Tiamanti)
* Fixed petty spells and spells without a lore being listed under their own lore in wfrp4e 10 (thanks to Tiamanti)
* Fixed the HUD not rendering for actors carrying a container: the container icon had an unclosed `class` attribute (thanks to Hendar23 and Rogalek)
* Fixed missing images of manual and test independent effects
* Fixed test independent effects not being applied to targets and areas
* Fixed container weight ignoring item quantity
* Fixed rollable traits missing from the Combat tab and not rolling when clicked in wfrp4e 10
* Fixed traits without an attack showing their specification as damage in wfrp4e 10
* Fixed German localization not being registered in the manifest
* Fixed input icons of the Help window missing from the release archive
* Added Russian localization (thanks to nPocToI4eJI for providing translation)
* Items, extended tests and Group Advantage actions now show their description in the tooltip on hover
* Fixed raw code of links and inline rolls showing in tooltips
* Fixed Group Advantage descriptions not being posted to chat when the action names are translated

## v3.3.0
* Migrated all actions from the deprecated `encodedValue` API to `onClick` closures (TAH Core 2.x)
* Fixed System Effects group — actions were not being added to the group due to an empty group reference
* Right-clicking actions now opens a context menu (TAH Core 2.1); "Open Item Sheet" and "Open Parent Item Sheet" entries available for relevant action types
* Emptied RollHandler — all action logic now lives in ActionHandler `onClick` closures
* Refactored ActionHandler, RollHandler, and SystemManager to factory functions
* Talent and Spell actions now show the item description in their tooltip on hover
* Added German localization (thanks to isegal2001-lol for providing translation)

## v3.2.1
* Restored bypassing Test Dialog by holding ALT
* Allowed for Public Roll mode in the **Shift Roll Mode** setting.

## v3.2.0
* Verified for v13.342
* Ensured pointer events for actions with `disabled` class (armour in combat tab)
* Added registration of all System Effects (based on `game.wfrp4e.config.systemEffects`) and a `System Effects` group. 
  * Those actions are not assigned a group, and group is not assigned a parent by default. They can be added manually by users should they choose to.  

## v3.1.1
* Improve spell casting/channelling to ensure roll execution
* Help: Removed "magic" inline helper and updated spell references
* Help: Updated cheatsheet references for Extended Tests

## v3.1.0
* Refactored Spell Action activation to not rely on Actor Sheet anymore
  * Added configurable Setting that allows users to set preferred Action (Cast, Channel or Prompt) with CTRL reversing that selection
* Added Help window

## v3.0.1
* Inactive Traits are now no longer added to Combat Actions

## v3.0.0
* Updated code for compatibility with TAH Core 2.0
* Moved styling to separate Style called `WFRP4e Dark Red`
* Added new style called `WFRP4e Brown`
* Added new Utility Actions
  * Token Action "Toggle Disposition" which will cycle dispositions for all selected Tokens
  * Character Action "Award XP" which will award XP to all selected Characters
  * 2 Combat Actions to modify Advantage of selected Actors
* Added Multiple Token support for the following Actions:
  * Characteristics 
  * Basic Skills - skill appears if it's Basic and all selected Tokens have it
  * Extended Tests - test appears if all selected Tokens have an Extended Test of the same name
  * Basic Combat Actions
  * Conditions
  * Utility Actions - Rolling for Initiative, Rest & Recovery, Rolling for Income, actions from Forien's Armoury and Item Piles

## v2.1.2
* Added Effect for `Additional Action` to prevent advantage being added via GM Toolkit
* Fixed `Additional Effort` applying outdated Effect (flags-based instead of Data Model based)
* Fixed `Additional Effort` not preventing advantage

## v2.1.1
* Fix displaying unequipped weapons with setting disabled.
* Fix Additional Effort Value Dialog after it's API changed.

## v2.1.0
* Re-added container's `carries` value
* Added support for Test Independent Effects (thanks to silentmark)

## v2.0.0
* Updated for Active Effects using Data Models (with [Warhammer Library](https://foundryvtt.com/packages/warhammer-lib)) and verified for WFRP4e 8.0.1
* Added support for `Grimoires` item type from [Forien's Armoury](https://foundryvtt.com/packages/forien-armoury/) module

## v1.2.1
* Verified for Foundry v12

## v1.2.0
* Added support for Group Advantage actions
  * This feature requires purchased, installed, and activated official ["Up in Arms"](https://foundryvtt.com/packages/wfrp4e-up-in-arms) module.

## v1.1.2
* Hopefully fixed "control" key error on Mac?
* Added missing ManualEffects label to English localization
* Updated Japanese localization (thanks @doumoku!)

## v1.1.1
* Added missing localization string for `Magic Scrolls` group 

## v1.1.0
* Added support for `Scrolls` item type from [Forien's Armoury](https://foundryvtt.com/packages/forien-armoury/) module
* Added new setting for Default Bypass Mode
  * With setting enabled, all Rolls made from Token Action HUD will bypass Dialog by default
  * With setting disabled, all Rolls made from Token Action HUD will show Dialog by default
  * Holding Alt while clicking on a Test, will do the opposite to the setting

## v1.0.1
* Added localization string for new setting

## v1.0.0
* Added French localization (thanks to LeRatierBretonnien for providing translation)
* Added Wounds, Advantage and Channeling SL numbers to group buttons
* Updated and added support for new WFRP4e's Active Effects
  * Added section for Manual Scripts under the Combat tab.
* Added option to damage/repair armour and weapons 
  * While holding Control, Left Click repairs, Right Click damages
* Right clicking on Weapon in Combat tab will now open its Sheet
* Added Shift modifier. While holding Shift, the Roll Mode will be set to Blind GM Roll
  * Roll Mode forced by holding Shift can be changed in Settings


## v0.0.13
* Added Polish localization (thanks to silentmark for providing translation)
* Fixed targetable traits being treated as invokable

## v0.0.12
* Updated code for TAH Core 1.5

## v0.0.11
* Added Japanese localization (thanks to user doumoku for providing translation)

## v0.0.10
* Fixed the Condition names translation for WFRP4e 7.0.0

## v0.0.9
* Removed talent duplicates

## v0.0.8
* Added support for Extended Tests

## v0.0.7
* Added translation keys for tooltips thanks to Txus
* Added support for activatable traits

## v0.0.6
* Tweaked CSS to fix background in the Customization Dialog
* Allowed rendering of actions in talents, skills and magic tabs
* Fixed Prayers not being rollable

## v0.0.5
* Small tweak to CSS
* Updated module preview GIF

## v0.0.4
* Initial release
- Module currently offers: 
  - Fully working rolling of Characteristics, Skills, Spells, Prayers and Weapons
  - Checking and Posting of other Items such as Talents, Traits and Trappings
  - Displays current Armour values
  - Rollable Traits and basic combat actions
  - Basic Character Actions such as Initiative, Income and Rest rolls
  - Way to use apply-able and target-able items