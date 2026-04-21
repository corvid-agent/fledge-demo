use anyhow::Result;
use clap::Parser;

mod config;
mod greet;

#[derive(Parser)]
#[command(name = "fledge-demo", about = "Demo project for fledge")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(clap::Subcommand)]
enum Commands {
    Greet {
        #[arg(short, long)]
        name: Option<String>,
        #[arg(short, long, default_value = "en")]
        lang: String,
    },
    Config {
        #[arg(short, long)]
        show: bool,
    },
}

fn main() -> Result<()> {
    let cli = Cli::parse();

    match cli.command {
        Commands::Greet { name, lang } => {
            let who = name.unwrap_or_else(|| "world".to_string());
            let msg = greet::greet(&who, &lang);
            println!("{msg}");
        }
        Commands::Config { show } => {
            let cfg = config::AppConfig::default();
            if show {
                println!("{}", serde_json::to_string_pretty(&cfg)?);
            }
        }
    }

    Ok(())
}
