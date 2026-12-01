JPRT - Home Content Selection update

Implemented in source:
- Admin panel has a HOME CONTENT tab.
- Admin can choose News, Gallery media, and Drivers displayed on Home.
- Choices are saved to SiteSettings via the existing /api/settings endpoint.
- IDs and selection-config flags are stored in the site_settings table; Hibernate ddl-auto=update adds columns.
- Unselected entries are NOT deleted and remain in their individual public listing pages.

IMPORTANT: This package's bundled static frontend build has not been rebuilt in this environment.
After extracting:
1. Start XAMPP/MySQL as usual.
2. Open terminal in frontend folder.
3. Run npm install (if needed).
4. Run npm run build. This should update backend/src/main/resources/static.
5. Stop the backend process.
6. Delete backend/target if it exists.
7. Run backend/run-local.bat (or your existing local startup script).

The frontend source changes are in frontend/src/pages/Admin.jsx and Home.jsx.
Backend changes are in backend/src/main/java/id/jprt/model/SiteSettings.java and SiteSettingsController.java.
