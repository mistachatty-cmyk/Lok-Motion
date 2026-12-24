# Public view and owner view

- Public: motion.gsix.online/shelf and /finds. Cleared libraries, links, and builds whose licence allows copying.
- Owner: gsix.online/admin/motion-vault (staff sign-in, owner or admin). The same pages plus on-hold libraries and look-only builds, tagged and filterable.
- The private list lives in the private Gsixhub repo (apps/hub/app/admin/motion-vault/extra.generated.ts). This repo is public: never put it here.
- Refresh builds: `python3 scripts/finds.py /tmp/private.json`, then paste that list into `builds` in extra.generated.ts.
- The switch shows on public pages once you have used it from the owner view. It is a shortcut, not the lock; the lock is the gsix.online sign-in.
- shelf/registry.json and HOLD.md are still public in this repo: names, licences and reasons only, no copied code for held items.
