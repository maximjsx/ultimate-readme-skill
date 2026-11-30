<div align="center">

# Tempest

**Dynamic weather you can see, for Paper servers.**

Tornadoes that pick up your players. Lightning that hunts the highest block. Sandstorms that close in the horizon. Hail that hurts.

[Modrinth](https://modrinth.com/plugin/tempest-weather) · [Source](https://github.com/maximjsx/Tempest) · [Developer API](#developer-api) · [Commands](#commands)

![Paper 1.21.1 - 1.21.4](https://img.shields.io/badge/Paper-1.21.1--1.21.4-blue)
![Version 1.3.0](https://img.shields.io/badge/version-1.3.0-green)
![License MIT](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

Vanilla weather is a sky texture and some rain particles. Tempest turns weather into something that happens *in* the world: built from block displays, sent to the client through packets, and different from one part of the map to the next. No resource pack required.

## Weather events

| Event | What happens |
| --- | --- |
| **Tornado** | A funnel built from about 300 block displays. It wanders for 40 to 90 seconds, pulls in mobs, players and loose blocks within 12 blocks, then throws them out. |
| **Thunderstorm** | Lightning strikes the highest block near players, about once every 3 seconds. Lightning rods redirect strikes from up to 32 blocks away. |
| **Sandstorm** | Desert biomes only. Fog shrinks the view distance to 4 chunks, players without a helmet get Slowness I, and sand particles blow in the wind direction. |
| **Hail** | Small ice block displays fall and shatter, dealing 1 damage to players with no roof above them. |

> [!TIP]
> Build a lightning rod. During a thunderstorm it pulls strikes from up to 32 blocks away, away from your roof.

## How it works

- **Regional weather.** The world is split into regions of 512x512 blocks, and each region picks its own weather. A tornado can tear through the plains while the desert next door is buried in a sandstorm.
- **Biome-based chances.** How likely each event is comes from `weather.yml`, set per biome group: `plains`, `desert`, `ocean` and `mountains`.
- **Forecast.** Every region knows its next 3 events ahead of time. Players can check them with `/tempest forecast`.
- **No resource pack.** Sandstorm fog is sent to the client through packets, so players join and see it with nothing to download.

## Installation

1. Download the jar from [Modrinth](https://modrinth.com/plugin/tempest-weather).
2. Put it in your server's `plugins` folder.
3. Restart the server.
4. Adjust the weather chances in `weather.yml`, then run `/tempest reload`.

### Compatibility

| Platform | Supported |
| --- | --- |
| Paper 1.21.1 to 1.21.4 | Yes |
| Folia | No |

## Commands

| Command | Description | Permission |
| --- | --- | --- |
| `/tempest start <type> [region]` | Start a weather event, in your current region or the one given | `tempest.admin` |
| `/tempest stop [region]` | Stop the weather in a region | `tempest.admin` |
| `/tempest forecast` | Show the next 3 events for each region | `tempest.forecast` |
| `/tempest reload` | Reload the configuration | `tempest.admin` |

## Performance

One tornado costs **0.6 ms per tick**, measured by the author on a Ryzen 5 5600.

## Developer API

Tempest is published on JitPack.

<details open>
<summary><b>Maven</b></summary>

```xml
<repositories>
    <repository>
        <id>jitpack.io</id>
        <url>https://jitpack.io</url>
    </repository>
</repositories>

<dependencies>
    <dependency>
        <groupId>com.github.maximjsx</groupId>
        <artifactId>Tempest</artifactId>
        <version>1.3.0</version>
        <scope>provided</scope>
    </dependency>
</dependencies>
```

</details>

<details>
<summary><b>Gradle (Kotlin DSL)</b></summary>

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:Tempest:1.3.0")
}
```

</details>

### Start weather from code

```java
Tempest.api().start(WeatherType.TORNADO, location, Duration.ofSeconds(60));
```

### Events

| Event | Cancellable | Fired when |
| --- | --- | --- |
| `WeatherStartEvent` | Yes | A weather event is about to start |
| `WeatherEndEvent` | No | A weather event ends |
| `TornadoPickupEvent` | Yes | A tornado picks up a mob, player or block |

For example, to keep a tornado from picking anything up:

```java
@EventHandler
public void onPickup(TornadoPickupEvent event) {
    event.setCancelled(true);
}
```

## Changelog

| Version | Date | Added |
| --- | --- | --- |
| 1.3.0 | 2026-04-22 | Hail, forecast, developer API |
| 1.2.0 | 2026-01-10 | Sandstorms, regional weather |
| 1.0.0 | 2025-09-02 | Thunderstorms and tornadoes |

## License

Tempest is released under the [MIT License](LICENSE).
