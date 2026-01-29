# Task 04: Add translations (FR/EN)

## Summary

Add all translation keys required for the Prospects feature in both French and English.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                             |
| ----- | --------------------------------------- |
| NFR-3 | Use existing UI patterns and components |

---

## Technical Details

### Files to modify

- `src/locales/fr.json`
- `src/locales/en.json`

### French translations

```json
{
  "prospects": {
    "title": "Prospects",
    "search": {
      "placeholder": "Rechercher par nom ou entreprise..."
    },
    "table": {
      "name": "Prénom",
      "lastName": "Nom",
      "company": "Entreprise",
      "empty": "Aucun prospect trouvé",
      "loading": "Chargement des prospects..."
    },
    "pagination": {
      "previous": "Précédent",
      "next": "Suivant",
      "page": "Page {{current}} sur {{total}}",
      "showing": "Affichage de {{from}} à {{to}} sur {{total}} résultats"
    },
    "detail": {
      "title": "Détails du prospect",
      "close": "Fermer",
      "fields": {
        "name": "Prénom",
        "lastName": "Nom",
        "company": "Entreprise",
        "email": "Email",
        "phone": "Téléphone",
        "createdAt": "Créé le"
      }
    }
  }
}
```

### English translations

```json
{
  "prospects": {
    "title": "Prospects",
    "search": {
      "placeholder": "Search by name or company..."
    },
    "table": {
      "name": "First Name",
      "lastName": "Last Name",
      "company": "Company",
      "empty": "No prospects found",
      "loading": "Loading prospects..."
    },
    "pagination": {
      "previous": "Previous",
      "next": "Next",
      "page": "Page {{current}} of {{total}}",
      "showing": "Showing {{from}} to {{to}} of {{total}} results"
    },
    "detail": {
      "title": "Prospect Details",
      "close": "Close",
      "fields": {
        "name": "First Name",
        "lastName": "Last Name",
        "company": "Company",
        "email": "Email",
        "phone": "Phone",
        "createdAt": "Created at"
      }
    }
  }
}
```

---

## Dependencies

None

---

## Acceptance Criteria

- [ ] All keys added to fr.json
- [ ] All keys added to en.json
- [ ] Keys use consistent naming convention
- [ ] Placeholders ({{current}}, {{total}}, etc.) are correct
