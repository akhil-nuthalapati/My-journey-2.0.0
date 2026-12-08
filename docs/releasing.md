# Tests, signing and GitHub handoff

Use the repository root as the working directory. Run `npm ci` and `npm run build`. In PowerShell set `$env:JOURNEY_TEST_SOURCE='1'` and run `npm run test:desktop` to test the reorganized source. The suite uses a temporary SQLite profile and checks migration, navigation, tasks, themes, native viewers and restart persistence. With local Ollama and the WSL compiler tools available, `npm run test:studio` also checks SQL, Java/C++, live model responses, notes, recall, interviews, plan repair and backup recovery. [Test suites](../tests)

## Artifacts

On the Windows signing machine, `npm run package` builds the NSIS installer. To create a portable edition from that package, run `npx electron-builder --win portable --x64 --prepackaged release/win-unpacked`. Signing requires the certificate’s private key in the Windows certificate store. The public thumbprint in package.json cannot sign files. Authenticode uses SHA-256 and an RFC 3161 timestamp. The NVSA certificate is self-signed, so recipients may see an unknown-publisher warning.

The existing 2.0.0 installer, portable executable, installer block map, public certificate and SHA-256 manifest are local release outputs. These signed binaries predate the source reorganization. Verify download hashes with `Get-FileHash -Algorithm SHA256`.

## GitHub

This folder has its own Git root. Review `git status --short` here. Track source, lockfile, tests, offline content with attribution, and documentation. The ignore file excludes dependencies, generated builds, local release outputs, databases and private signing material. Upload large executables as GitHub Release assets. Configure your own remote before pushing.

For a UI change, regenerate screenshots with `node scripts/capture-docs.cjs` after building. Regenerate function pages with `npm run docs:reference`. For a content change, retain the original credit, license and source URL. The NeetCode importer takes a local upstream checkout; the Doocs importer uses network sources. The Python verification script regenerates release evidence by compiling and exercising Binary Search methods. [Maintenance tools](../scripts)
