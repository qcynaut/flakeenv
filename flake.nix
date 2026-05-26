{
  description = "Development environment for flakeenv";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    {
      self,
      nixpkgs,
      flake-utils,
    }:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = import nixpkgs { inherit system; };
      in
      {
        devShells.default = pkgs.mkShell {
          nativeBuildInputs = with pkgs; [
            github-cli
            nodejs_24
            pnpm
          ];

          shellHook = ''
            if [ -z "$NIX_FISH_SHELL" ]; then
              export NIX_FISH_SHELL=1
              case "$-" in
                *i*) exec ${pkgs.fish}/bin/fish ;;
              esac
            fi
          '';
        };
      }
    );
}
