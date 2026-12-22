# 8. Separate initial publication from routine updates

Keep the existing public repository and custom domain. Prepare and test the replacement locally without triggering publication. Before the initial switch, confirm Pages settings and a way back to the previous site, then follow the approval sequence in ADR 0007.

After launch, successful pushes to `main` deploy through GitHub Actions. Require project checks, static build, reserved-path validation and Playwright against the produced artifact before deployment. Publish only that artifact and keep a failed check from replacing the live site.
