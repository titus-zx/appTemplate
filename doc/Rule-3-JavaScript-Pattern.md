# Modal JavaScript Pattern - CRITICAL

## Standard Modal Pattern

**CRITICAL**: All modules MUST use the `.show` class for modal visibility (NOT `.active` or any other class).

### Opening Modals

```javascript
// CORRECT - Use .show class
const openNewModal = () => {
    isEditMode = false;
    form.reset();
    modalTitle.innerHTML = '<i class="ph ph-plus"></i> New Item';
    modal.classList.add('show');  // ✅ CORRECT
};

const openEditModal = (id) => {
    isEditMode = true;
    const item = getItemById(id);
    populateForm(item);
    modalTitle.innerHTML = '<i class="ph ph-pencil"></i> Edit Item';
    modal.classList.add('show');  // ✅ CORRECT
};

// WRONG - Do NOT use .active
modal.classList.add('active');  // ❌ WRONG
```

### Closing Modals

```javascript
// CORRECT - Remove .show class
const closeModal = () => {
    modal.classList.remove('show');  // ✅ CORRECT
};

// Close button event
closeButton.addEventListener('click', () => {
    modal.classList.remove('show');
});

// Cancel button event
cancelButton.addEventListener('click', () => {
    modal.classList.remove('show');
});

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

// WRONG
modal.classList.remove('active');  // ❌ WRONG
```

### CSS Requirement

```css
.modal {
    display: none;
    position: fixed;
    /* ... other styles ... */
}

.modal.show {
    display: flex;
    animation: modalFadeIn 0.3s ease;
}
```

## Verification Checklist

Before creating a new module, verify:
- [ ] Modal uses `.show` class (NOT `.active`)
- [ ] JavaScript adds `.show` to open modal
- [ ] JavaScript removes `.show` to close modal
- [ ] CSS has `.modal.show` selector
- [ ] Close button removes `.show` class
- [ ] Outside click removes `.show` class
- [ ] Cancel button removes `.show` class

## Common Mistakes to Avoid

❌ **WRONG**: Using `.active` class
```javascript
modal.classList.add('active');  // DON'T DO THIS
```

✅ **CORRECT**: Using `.show` class
```javascript
modal.classList.add('show');  // DO THIS
```

---

**Reference Implementation**: See `src/js/ui.js` (Sales module) for the standard pattern.
