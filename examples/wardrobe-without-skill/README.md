# Wardrobe

**Packet-based cosmetics for Paper and Folia: hats, backpacks, balloons, trails and emotes, with no server-side entities.**

[![Modrinth](https://img.shields.io/modrinth/v/wardrobe-cosmetics?label=Modrinth&logo=modrinth)](https://modrinth.com/plugin/wardrobe-cosmetics)
[![JitPack](https://jitpack.io/v/maximjsx/Wardrobe.svg)](https://jitpack.io/#maximjsx/Wardrobe)
![bStats](https://img.shields.io/bstats/servers/26001?label=bStats)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)

Wardrobe is a cosmetics plugin and a library. Server owners get a ready-to-use `/wardrobe` menu, and developers get an API to equip cosmetics, listen to events, and add new cosmetic types.

Every cosmetic is sent as packets, one set per viewer. Nothing is spawned on the server, so cosmetics do not add entities, do not tick, and cannot be hit, pushed or saved into the world.

---

## Contents

- [Cosmetic slots](#cosmetic-slots)
- [How it works](#how-it-works)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Commands and permissions](#commands-and-permissions)
- [Defining cosmetics](#defining-cosmetics)
- [Developer API](#developer-api)
- [Release history](#release-history)
- [Used by](#used-by)
- [License](#license)

---

## Cosmetic slots

| Slot | What the player sees |
|------|----------------------|
| **Hats** | An item worn on the head. |
| **Backpacks** | An item display riding on the player that turns with the body yaw. |
| **Balloons** | A mob or item on a lead, floating 2.5 blocks above the player and swaying with a spring motion. |
| **Trails** | Particles left behind the player while they move. |
| **Emotes** | Short keyframed animations of item displays around the player. |

## How it works

- **Packet-only.** No entity exists on the server. Each viewer gets their own packets.
- **Distance culling.** Cosmetics are hidden from viewers more than 48 blocks away. The distance is configurable.
- **Respects visibility.** Cosmetics are hidden while the wearer is invisible or in spectator mode.
- **Works with any resource pack.** Cosmetics point to item model ids, so they work with vanilla models, your own pack, Nexo or ItemsAdder.
- **Async storage.** Equipped cosmetics are stored in SQLite or MySQL and are loaded and saved off the main thread.

## Requirements

| | Version |
|---|---|
| Server | Paper 1.21.4 or Folia 1.21.4 |
| Dependency | PacketEvents 2.7.0 or newer |

## Installation

1. Install PacketEvents 2.7.0 or newer.
2. Download Wardrobe from [Modrinth](https://modrinth.com/plugin/wardrobe-cosmetics) and put the jar in your `plugins/` folder.
3. Start the server.
4. Add or edit cosmetics in `plugins/Wardrobe/cosmetics/*.yml`.
5. Choose SQLite or MySQL for storage, then run `/wardrobe reload`.

## Usage

Players run `/wardrobe` to open the menu. It has one page per slot:

**Hats** · **Backpacks** · **Balloons** · **Trails** · **Emotes**

A rotating preview mannequin shows the cosmetic before it is equipped. Players only see the cosmetics they have permission for.

## Commands and permissions

| Command | Description | Permission |
|---------|-------------|------------|
| `/wardrobe` | Open the cosmetics menu | `wardrobe.use` |
| `/wardrobe equip <player> <id>` | Equip a cosmetic on a player | `wardrobe.admin` |
| `/wardrobe unequip <player> <slot>` | Remove the cosmetic in a slot | `wardrobe.admin` |
| `/wardrobe reload` | Reload configuration and cosmetics | `wardrobe.admin` |

Each cosmetic also has its own permission:

```
wardrobe.cosmetic.<id>
```

For example, `wardrobe.cosmetic.red_balloon` unlocks the cosmetic with the id `red_balloon`.

## Defining cosmetics

Cosmetics live in YAML files in the `cosmetics/` folder, and you can split them across as many files as you like. Each cosmetic has an id and refers to an **item model id** instead of a custom model data number. That means any resource pack that provides the model will work, whether you build it yourself or ship it with Nexo or ItemsAdder.

The cosmetic id is the one used in commands, in the API and in the `wardrobe.cosmetic.<id>` permission.

## Developer API

Wardrobe is on JitPack. Add it as `compileOnly`, because the plugin provides it at runtime.

**Gradle (Kotlin DSL)**

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:Wardrobe:2.4.0")
}
```

**Maven**

```xml
<repositories>
    <repository>
        <id>jitpack.io</id>
        <url>https://jitpack.io</url>
    </repository>
</repositories>

<dependency>
    <groupId>com.github.maximjsx</groupId>
    <artifactId>Wardrobe</artifactId>
    <version>2.4.0</version>
    <scope>provided</scope>
</dependency>
```

Declare Wardrobe as a dependency in your plugin descriptor so it loads first.

### Equip a cosmetic

```java
Wardrobe.api().equip(player, CosmeticSlot.BALLOON, "red_balloon");
```

### Events

| Event | Cancellable | Fired when |
|-------|:-----------:|------------|
| `CosmeticEquipEvent` | Yes | A cosmetic is about to be equipped |
| `CosmeticUnequipEvent` | No | A cosmetic is unequipped |

Cancel `CosmeticEquipEvent` to block an equip, for example during a minigame.

### Custom cosmetic types

To add your own kind of cosmetic, implement `CosmeticRenderer` and register it with Wardrobe. Your renderer is used next to the built-in hats, backpacks, balloons, trails and emotes.

## Release history

| Version | Date | Highlights |
|---------|------|------------|
| **2.4.0** | 2026-06-01 | Emotes, Folia support, custom renderer API |
| 2.0 | 2025-08-30 | Balloons, trails, GUI |
| 1.0 | 2025-02-14 | Hats and backpacks |

## Used by

- **frostmc** ([frostmc.net](https://frostmc.net))

Running Wardrobe on your server? Open an issue or a pull request to be added here.

## Contributing

Wardrobe is built by 4 contributors. Bug reports, ideas and pull requests are welcome on [GitHub](https://github.com/maximjsx/Wardrobe).

## License

Wardrobe is released under the [GNU General Public License v3.0](LICENSE).
