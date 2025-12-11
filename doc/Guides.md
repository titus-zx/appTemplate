# SmartApp Template Framework - AI-Assisted Development Guide

## Overview

This guide explains how to use the SmartApp Template Framework to rapidly generate web application modules with AI assistance. The framework provides standardized templates, patterns, and specifications that enable AI coding assistants to generate consistent, production-ready code.

---

## Prerequisites

### 1. AI Code Editor (Choose One)

Install one of the following AI-powered code editors:

#### **VS Code + GitHub Copilot**
- Download: https://code.visualstudio.com/
- Install GitHub Copilot extension
- Requires GitHub Copilot subscription

#### **Cursor**
- Download: https://cursor.sh/
- Built-in AI assistance
- Free tier available

#### **Windsurf**
- Download: https://codeium.com/windsurf
- AI-powered development environment
- Free tier available

#### **Antigravity (Recommended)**
- Google's advanced AI coding assistant
- Best for complex module generation
- Follows specifications precisely

### 2. Node.js

**Required for running the local development server**

- Download: https://nodejs.org/
- Install LTS version (v18 or higher)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### 3. Git

**Required for version control and code management**

- Download: https://git-scm.com/downloads
- Install with default settings
- Verify installation:
  ```bash
  git --version
  ```

**Initial Git Configuration:**
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**Basic Git Workflow:**
```bash
# Initialize repository (if not already initialized)
git init

# Check status
git status

# Add files to staging
git add .

# Commit changes
git commit -m "Your commit message"

# Create a branch
git checkout -b feature/new-module

# Push to remote
git push origin main
```

### 4. Firebase CLI

**Required for deploying the application to Firebase Hosting**

**Installation:**
```bash
npm install -g firebase-tools
```

**Verify installation:**
```bash
firebase --version
```

**Firebase Setup:**

1. **Login to Firebase:**
   ```bash
   firebase login
   ```
   
   This will open your browser for authentication. After successful login, you'll see:
   ```
   Already logged in as your-email@example.com
   ```

2. **Initialize Firebase in your project:**
   ```bash
   firebase init hosting
   ```
   
   **Answer the prompts as follows:**
   
   - **"Are you ready to proceed?"** → Type `Y` and press Enter
   
   - **"Please select an option:"** → Choose:
     - **"Use an existing project"** (if you have a Firebase project)
     - **"Create a new project"** (if you need to create one)
   
   - **"Select a default Firebase project for this directory:"** → Choose your project from the list
   
   - **"What do you want to use as your public directory?"** → Type `src` and press Enter
   
   - **"Configure as a single-page app (rewrite all urls to /index.html)?"** → Type `N` and press Enter
     - **Important:** Answer `N` (No) to allow direct access to all HTML files
   
   - **"Set up automatic builds and deploys with GitHub?"** → Type `N` and press Enter
   
   - **"File src/index.html already exists. Overwrite?"** → Type `N` and press Enter
     - **Important:** Answer `N` (No) to keep your existing files
   
   **Expected Output:**
   ```
   ✔ Select a default Firebase project for this directory: your-project-id
   ✔ What do you want to use as your public directory? src
   ✔ Configure as a single-page app (rewrite all urls to /index.html)? No
   ✔ Set up automatic builds and deploys with GitHub? No
   +  Wrote src/404.html
   ✔ File src/index.html already exists. Overwrite? No
   i  Skipping write of src/index.html
   i  Writing configuration info to firebase.json...
   i  Writing project information to .firebaserc...
   +  Firebase initialization complete!
   ```

3. **Verify Firebase Configuration:**
   
   Check that `firebase.json` was created in your project root:
   ```json
   {
     "hosting": {
       "public": "src",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**"
       ]
     }
   }
   ```

4. **Deploy to Firebase:**
   ```bash
   firebase deploy
   ```
   
   **Expected Output:**
   ```
   === Deploying to 'your-project-id'...
   
   i  deploying hosting
   i  hosting[your-project-id]: beginning deploy...
   i  hosting[your-project-id]: found X files in src
   ✔  hosting[your-project-id]: file upload complete
   i  hosting[your-project-id]: finalizing version...
   ✔  hosting[your-project-id]: version finalized
   i  hosting[your-project-id]: releasing new version...
   ✔  hosting[your-project-id]: release complete
   
   ✔  Deploy complete!
   
   Project Console: https://console.firebase.google.com/project/your-project-id/overview
   Hosting URL: https://your-project-id.web.app
   ```

5. **Access Your Deployed App:**
   
   Your app will be available at:
   - `https://your-project-id.web.app/index.html`
   - `https://your-project-id.web.app/home.html`
   - `https://your-project-id.web.app/sales.html`
   - `https://your-project-id.web.app/customers.html`
   - `https://your-project-id.web.app/products.html`
   
   Or use the command:
   ```bash
   firebase open hosting:site
   ```

**Firebase Configuration File (`firebase.json`):**
```json
{
  "hosting": {
    "public": "src",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "/",
        "destination": "/index.html"
      }
    ]
  }
}
```

**Deployment Workflow:**
```bash
# Test locally first
npm start

# Build/prepare for production (if needed)
# [Add any build steps here]

# Deploy to Firebase
firebase deploy

# Deploy only hosting
firebase deploy --only hosting
```

---

## Quick Start

### Step 1: Clone or Download Template

```bash
git clone <repository-url>
cd appTemplate
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Development Server

**Windows:**
```bash
.\start.bat
```

**Mac/Linux:**
```bash
npm start
```

### Step 4: Access Application

Open your browser and navigate to:
```
http://localhost:8080/index.html
```

**Available Pages:**
- Dashboard: `http://localhost:8080/home.html`
- Sales Orders: `http://localhost:8080/sales.html`
- Customers: `http://localhost:8080/customers.html`
- Products: `http://localhost:8080/products.html`

---

## Module Generation Workflow

### Phase 1: Create Module Specification

**1. Review Module Specification Rules**

Read the following documents in order:
- `doc/Module-Spec-Rules.md` - Overall standards and guidelines
- `doc/Module-0-Dashboard.md` - Dashboard example
- `doc/Module-1-Sales.md` - Data table module example
- `doc/Module-2-Customers.md` - Customer management example
- `doc/Module-3-Products.md` - Product management example

**2. Create New Module Specification**

Create a new file: `doc/Module-X-YourModule.md`

**Template Structure:**
```markdown
# Module X: [Module Name] - Data Specification

## Module Overview
**Module Name**: [Full Module Name]
**Module ID**: Module-X-[ModuleName]
**Purpose**: [Brief description of module purpose]
**File**: [modulename.html]

---

## Menu Integration

| Property | Value |
|----------|-------|
| **Display Name** | [Display Name] |
| **Menu Icon** | ph-[icon-name] |
| **Menu Section** | MAIN or SETTINGS |
| **Menu Order** | [Number] |
| **Header Title** | [Title] |
| **Header Subtitle** | [Subtitle] |
| **Page Identifier** | [identifier] |
| **File Name** | [filename.html] |

### Generated Code
[Include menu.html, header.js, and HTML title examples]

---

## 1. Main Table: [Entity Name]

| No | Field Name | Data Type | Mandatory | Main View | Field Type | Description |
|----|------------|-----------|-----------|-----------|------------|-------------|
| 1 | **[Section]** | title | - | - | - | Section header |
| 2 | [Field] | text/number/date | Y/N | Y/N | input/select | [Description] |

[Continue with all fields...]

---

## 2. Relationships
[Define relationships with other modules]

---

## 3. Filter & Search Specifications
[Define filters and search criteria]

---

## 4. Validation Rules
[Define validation rules]

---

## 5. Display Specifications
[Define how data should be displayed]
```

**3. Use AI to Generate Specification**

**Prompt Example:**
```
Create a module specification for an Inventory Management module following the 
pattern in Module-3-Products.md. The module should track:
- Inventory items with SKU, quantity, location
- Stock movements (in/out)
- Reorder alerts
- Supplier information

Follow the exact structure from Module-Spec-Rules.md including:
- Module Overview
- Menu Integration section
- Main table specification
- All required sections
```

---

### Phase 2: Generate Module Code

**1. Review Generation Rules**

Read these documents before generating code:
- `doc/Rule-1-Module-Template.md` - HTML structure template
- `doc/Rule-2-Component-Patterns.md` - Component patterns and CSS
- `doc/Rule-3-JavaScript-Pattern.md` - JavaScript patterns
- `doc/Rule-4-Module-Generation.md` - Complete generation checklist

**2. Generate HTML File**

**AI Prompt:**
```
Generate the HTML file for [ModuleName] following Rule-1-Module-Template.md.

Requirements:
1. Use the exact head structure from Rule-1
2. Include sidebar-container and main-header-container
3. Follow the module-section pattern
4. Include all filters from the spec
5. Create the data table with all columns
6. Add pagination section
7. Include Add/Edit modal
8. Include Delete confirmation modal
9. Load all required scripts in correct order

Reference: customers.html for the exact pattern
Spec: Module-X-[ModuleName].md
```

**3. Generate JavaScript File**

**AI Prompt:**
```
Generate js/[modulename].js following Rule-3-JavaScript-Pattern.md.

Requirements:
1. Follow the exact pattern from customers.js
2. Implement all CRUD operations
3. Add filtering logic from spec
4. Implement pagination
5. Handle modal open/close with .show class
6. Add form validation
7. Implement toast notifications
8. Follow the exact function structure

Reference: js/customers.js
Spec: Module-X-[ModuleName].md
```

**4. Add Data Service**

**AI Prompt:**
```
Add [module]Service to js/data.js following the pattern from productService.

Requirements:
1. Implement getAll[Entities]()
2. Implement get[Entity]ById(id)
3. Implement create[Entity](data)
4. Implement update[Entity](data)
5. Implement delete[Entity](id)
6. Generate mock data with 15-20 sample records
7. Use localStorage for persistence
8. Follow exact pattern from productService

Reference: productService in js/data.js
Spec: Module-X-[ModuleName].md
```

**5. Update Menu**

**AI Prompt:**
```
Add menu item to src/menu.html for [ModuleName].

Use the Menu Integration section from Module-X-[ModuleName].md:
- Display Name: [from spec]
- Icon: [from spec]
- href: [from spec]
- data-page: [from spec]

Add to the MAIN section in correct order.
```

**6. Update Header**

**AI Prompt:**
```
Add page configuration to js/header.js for [ModuleName].

Add to pageConfig object:
'[identifier]': {
    icon: '[icon from spec]',
    title: '[title from spec]'
}

Reference: Menu Integration section in Module-X-[ModuleName].md
```

---

### Phase 3: Verification

**1. Pre-Launch Checklist**

Use `doc/Rule-4-Module-Generation.md` checklist:

- [ ] HTML head has all 5 CSS files in correct order
- [ ] Phosphor Icons loaded via CSS link (not script)
- [ ] sidebar-container div present
- [ ] main-header-container div present
- [ ] header.js loaded inline after header container
- [ ] All 5 scripts loaded at end in correct order
- [ ] NO sidebar.js reference
- [ ] type="module" on theme.js, data.js, and module script
- [ ] Toast container div at end
- [ ] Module uses .module-section class
- [ ] Filter grid uses 3:2:2:2 ratio
- [ ] Primary button is 200px width
- [ ] Table rows are 40px height
- [ ] Modals use .show class
- [ ] Menu item added to menu.html
- [ ] Header title added to js/header.js
- [ ] Data service added to data.js

**2. Test Module**

1. Refresh browser (Ctrl+F5)
2. Click menu item - verify header updates
3. Test Create operation
4. Test Read/List with filters
5. Test Update operation
6. Test Delete operation
7. Test pagination
8. Test on mobile view (F12 > Device toolbar)

**3. Common Issues**

| Issue | Solution |
|-------|----------|
| Menu doesn't show | Check menu.js is loaded |
| Header doesn't update | Add page config to header.js |
| Modal doesn't open | Use .show class, not .active |
| Data doesn't save | Check data service in data.js |
| Filters don't work | Verify filter IDs match JavaScript |
| Mobile layout broken | Check responsive.css classes |

---

## AI Prompting Best Practices

### 1. Be Specific with References

**Good:**
```
Generate products.html following the exact structure of customers.html 
and the specification in Module-3-Products.md
```

**Bad:**
```
Create a products page
```

### 2. Reference Documentation

**Good:**
```
Follow Rule-1-Module-Template.md for HTML structure, 
Rule-2-Component-Patterns.md for CSS classes, and 
Rule-3-JavaScript-Pattern.md for JavaScript implementation
```

**Bad:**
```
Make it look nice
```

### 3. Provide Context

**Good:**
```
This module should follow the same pattern as Sales and Customers modules.
Use generic CSS classes from components.css and layout.css.
Do not create module-specific CSS.
```

**Bad:**
```
Style it however
```

### 4. Request Validation

**Good:**
```
After generating, verify against Rule-4-Module-Generation.md checklist
and confirm all required elements are present
```

**Bad:**
```
Just generate it
```

---

## Advanced Tips

### 1. Iterative Refinement

Generate in phases:
1. HTML structure first
2. Then JavaScript logic
3. Then data service
4. Finally integration (menu/header)

### 2. Use Existing Modules as Templates

Always reference existing modules:
- **Dashboard-style**: Use `home.html` as template
- **Data table**: Use `customers.html` as template
- **Complex forms**: Use `sales.html` as template

### 3. Maintain Consistency

Use AI to check consistency:
```
Compare my new module with customers.html and products.html.
Identify any inconsistencies in:
- HTML structure
- CSS class usage
- JavaScript patterns
- Modal behavior
- Pagination implementation
```

### 4. Leverage Specifications

Always generate spec first, then code:
```
Spec → HTML → JavaScript → Data Service → Integration
```

This ensures:
- Clear requirements
- Consistent structure
- Complete documentation
- Easy maintenance

---

## Troubleshooting

### Module Not Loading

1. Check browser console (F12)
2. Verify all scripts loaded
3. Check for JavaScript errors
4. Verify data service exists

### Styling Issues

1. Check CSS file order in head
2. Verify generic classes used
3. Check responsive.css for mobile
4. Inspect element (F12) to see applied styles

### Data Not Persisting

1. Check localStorage in DevTools (F12 > Application > Local Storage)
2. Verify data service implementation
3. Check function names match
4. Verify localStorage keys

---

## Resources

### Documentation
- `doc/Module-Spec-Rules.md` - Specification standards
- `doc/Rule-1-Module-Template.md` - HTML template
- `doc/Rule-2-Component-Patterns.md` - Component patterns
- `doc/Rule-3-JavaScript-Pattern.md` - JavaScript patterns
- `doc/Rule-4-Module-Generation.md` - Generation checklist

### Reference Implementations
- `src/home.html` - Dashboard module
- `src/sales.html` - Sales order module
- `src/customers.html` - Customer module (best reference)
- `src/products.html` - Product module

### Specifications
- `doc/Module-0-Dashboard.md` - Dashboard spec
- `doc/Module-1-Sales.md` - Sales spec
- `doc/Module-2-Customers.md` - Customer spec
- `doc/Module-3-Products.md` - Product spec

---

## Next Steps

1. **Practice**: Generate a simple module (e.g., Categories, Tags)
2. **Experiment**: Try different module types (dashboard, forms, lists)
3. **Customize**: Adapt patterns for your specific needs
4. **Contribute**: Improve templates and documentation

---

## Support

For issues or questions:
1. Review documentation in `doc/` folder
2. Check existing module implementations
3. Verify against checklists
4. Use AI to debug with specific error messages

---

**Version**: 1.0  
**Last Updated**: 2024-12-07  
**Framework**: SmartApp Template v1.0
