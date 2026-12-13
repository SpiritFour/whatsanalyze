{
  inputs = {
     nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
  };
  outputs =
    { systems, nixpkgs, ... }@inputs:
    let
      eachSystem = f: nixpkgs.lib.genAttrs (import systems) (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = eachSystem (pkgs: {
        default = let
          pnpm = pkgs.writeShellScriptBin "pnpm" ''
            exec ${pkgs.nodejs_22}/bin/corepack pnpm@8.15.8 "$@"
          '';
        in pkgs.mkShell {
          nativeBuildInputs = [
            pkgs.nodejs_22
            pnpm
            pkgs.firebase-tools
            # Firestore export/import and application-default credentials, which
            # the Firebase CLI does not cover.
            pkgs.google-cloud-sdk
            # Webhook endpoints, and forwarding them to the emulator locally.
            pkgs.stripe-cli
            # DNS records at Namecheap (whatsanalyze.com), e.g. a subdomain for
            # Firebase Hosting. Credentials: secrets/whatsanalyze.prod.env in
            # whatsanalyze-internal (its ops/namecheap-dns.md).
            pkgs.python3Packages.dns-lexicon
            pkgs.python311
            pkgs.git
            # Shared secrets in secrets.*.env (.sops.yaml).
            pkgs.sops
            # `make secrets` and friends; macOS has make, Linux hosts often not.
            pkgs.gnumake
          ];
        };

      });
    };
}
