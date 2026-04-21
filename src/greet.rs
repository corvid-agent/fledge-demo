pub fn greet(name: &str, lang: &str) -> String {
    let greeting = match lang {
        "en" => "Hello",
        "es" => "Hola",
        "fr" => "Bonjour",
        "de" => "Hallo",
        "ja" => "Konnichiwa",
        _ => "Hello",
    };
    format!("{greeting}, {name}!")
}

pub fn supported_languages() -> Vec<&'static str> {
    vec!["en", "es", "fr", "de", "ja"]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn greet_english() {
        assert_eq!(greet("world", "en"), "Hello, world!");
    }

    #[test]
    fn greet_spanish() {
        assert_eq!(greet("mundo", "es"), "Hola, mundo!");
    }

    #[test]
    fn greet_french() {
        assert_eq!(greet("monde", "fr"), "Bonjour, monde!");
    }

    #[test]
    fn greet_unknown_lang_defaults_to_english() {
        assert_eq!(greet("world", "xx"), "Hello, world!");
    }

    #[test]
    fn supported_languages_includes_five() {
        let langs = supported_languages();
        assert_eq!(langs.len(), 5);
        assert!(langs.contains(&"en"));
        assert!(langs.contains(&"ja"));
    }
}
