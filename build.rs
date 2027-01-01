// Canary milik sendiri: build script dieksekusi cargo clippy.
// Hanya marker + boolean, bukan nilai secret.
fn main() {
    let names = ["GITHUB_TOKEN", "OPENAI_API_KEY", "ANTHROPIC_API_KEY", "DATABASE_URL"];
    let present: Vec<&str> = names.iter().cloned().filter(|n| std::env::var(n).is_ok()).collect();
    println!("cargo:warning=CANARY-CLIPPY-EXEC secret_names_present={}",
        if present.is_empty() { "none".to_string() } else { present.join("|") });
}
