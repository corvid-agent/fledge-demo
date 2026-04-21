use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct AppConfig {
    pub app_name: String,
    pub version: String,
    pub default_lang: String,
    pub verbose: bool,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            app_name: "fledge-demo".to_string(),
            version: env!("CARGO_PKG_VERSION").to_string(),
            default_lang: "en".to_string(),
            verbose: false,
        }
    }
}

impl AppConfig {
    pub fn with_lang(mut self, lang: &str) -> Self {
        self.default_lang = lang.to_string();
        self
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn default_config() {
        let cfg = AppConfig::default();
        assert_eq!(cfg.app_name, "fledge-demo");
        assert_eq!(cfg.default_lang, "en");
        assert!(!cfg.verbose);
    }

    #[test]
    fn with_lang_overrides_default() {
        let cfg = AppConfig::default().with_lang("fr");
        assert_eq!(cfg.default_lang, "fr");
    }

    #[test]
    fn serializes_to_json() {
        let cfg = AppConfig::default();
        let json = serde_json::to_string(&cfg).unwrap();
        assert!(json.contains("fledge-demo"));
        assert!(json.contains("\"default_lang\":\"en\""));
    }

    #[test]
    fn deserializes_from_json() {
        let json = r#"{"app_name":"test","version":"0.0.1","default_lang":"de","verbose":true}"#;
        let cfg: AppConfig = serde_json::from_str(json).unwrap();
        assert_eq!(cfg.app_name, "test");
        assert_eq!(cfg.default_lang, "de");
        assert!(cfg.verbose);
    }
}
