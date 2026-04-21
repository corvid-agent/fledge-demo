# fledge-demo

Demo project showcasing [fledge](https://github.com/CorvidLabs/fledge) -- the dev-lifecycle CLI.

This project was scaffolded, tested, and reported on using fledge itself. It demonstrates how fledge handles a real Rust project: task running, dependency analysis, code metrics, environment diagnostics, and changelog generation.

## Quick Start

```bash
cargo build
cargo test
```

## Using fledge

```bash
# Run tasks defined in fledge.toml
fledge run test
fledge run ci

# Analyze dependencies
fledge deps
fledge deps --json

# Code metrics
fledge metrics

# Environment check
fledge doctor

# Check CI status
fledge checks
```

## Project Structure

- `src/main.rs` -- CLI entry point (clap)
- `src/greet.rs` -- Greeting module with i18n support
- `src/config.rs` -- App configuration with serde serialization
- `fledge.toml` -- Task definitions for fledge

## License

MIT
