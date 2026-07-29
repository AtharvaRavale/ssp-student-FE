# Dynamic Masterclass UI Update

- Preserved StaticFE theme colors and public layout.
- Kept dynamic API logic and public routes intact.
- Enhanced SessionPreview to display backend/admin payload data:
  - background image
  - instructor name/photo
  - date, time, duration, price
  - module count, topic count, seats, form field count
  - modules with logos/fallback badges
  - hot points
- Enhanced Class Detail page to show:
  - API-driven overview stats
  - admin uploaded session visual
  - full outcomes
  - full admin-customized curriculum modules/topics/durations
  - dynamic form field preview
  - dynamic lead form
- Improved DynamicLeadForm so email is not duplicated when email exists in the admin form payload.
- Build tested with npm run build.
