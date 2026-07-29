# Student FE v4 Integration Notes

## Main rule
Do not call all masterclasses on the detail page and then match by ID in frontend.

## Public list page
Uses backend pagination/filtering:
`GET /api/masterclasses/sessions/?page=&search=&module=&max_price=&ordering=`

The frontend does not filter/sort with JS anymore for the main masterclass list.

## Public detail page
Uses:
`GET /api/masterclasses/sessions/:id/page/`

This returns:
- masterclass
- registration_form
- modules
- enrollment_meta

## Registration form
Student form uses `registration_form.fields`, not old `session.form`.

## Enrollment submit
Uses:
`POST /api/masterclasses/sessions/:id/enroll/`

Payload:
```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "phone": "9876543210",
  "source": "masterclass_form",
  "consent": true,
  "form_response": {
    "current_role": "Student"
  }
}
```
