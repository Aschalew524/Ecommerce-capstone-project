## Role 1 — Admin API hardening + docs (Backend)

**Title:** Admin endpoints review (category/order/product) + role protection + API notes  
**Assignee:** Aschalew Abayneh  
**Reviewer:** Abel Gebru  
**Suggested branch:** `feature/backend-admin-api`

**Scope (files/folders)**
- `backend/src/controllers/adminCategoryController.js`
- `backend/src/controllers/adminOrderController.js`
- `backend/src/controllers/adminProductController.js`
- `backend/src/routes/adminRoutes.js`

**Acceptance criteria**
- [ ] All admin routes require auth middleware and appropriate role checks
- [ ] Error responses are consistent (status + message JSON)
- [ ] Add short endpoint notes to root `README.md` (admin section) or `docs/backend-api.md`

---

## Role 2 — Auth/JWT + env example keys (Backend)

**Title:** Auth flow review (JWT, login/register/me) + document required env keys  
**Assignee:** Asegid Adane  
**Reviewer:** Daniel Birhanu  
**Suggested branch:** `feature/backend-auth-env-docs`

**Scope**
- `backend/src/controllers/authController.js`
- `backend/src/middleware/auth.js`
- `backend/src/routes/authRoutes.js`
- `backend/src/models/User.js`

**Acceptance criteria**
- [ ] Document required backend env vars: `MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`, `PORT`
- [ ] Confirm JWT verification path works and returns clear 401/403 when missing/invalid
- [ ] No secrets committed (only docs / `.env.example` if added later)

---

## Role 3 — Cart + Orders end-to-end checklist (Backend)

**Title:** Cart + orders controllers/routes audit + end-to-end test checklist  
**Assignee:** Ashenafi Damena  
**Reviewer:** Milkessa Girma  
**Suggested branch:** `feature/backend-cart-orders`

**Scope**
- `backend/src/controllers/cartController.js`
- `backend/src/controllers/orderController.js`
- `backend/src/routes/cartRoutes.js`
- `backend/src/routes/orderRoutes.js`
- `backend/src/models/Cart.js`
- `backend/src/models/Order.js`

**Acceptance criteria**
- [ ] Verify all endpoints respond with correct status codes
- [ ] Add “manual test checklist” to `docs/test-checklist.md`
- [ ] Ensure endpoints match frontend usage (cart fetch/add/update/checkout)

---

## Role 4 — Products + Categories API correctness (Backend)

**Title:** Products/Categories endpoints review + data model field documentation  
**Assignee:** Abel Gezu
**Reviewer:** Mubarek Adem  
**Suggested branch:** `feature/backend-products-categories`

**Scope**
- `backend/src/controllers/productController.js`
- `backend/src/controllers/categoryController.js`
- `backend/src/routes/ProductRoutes.js`
- `backend/src/routes/categoryRoutes.js`
- `backend/src/models/Product.js`
- `backend/src/models/Category.js`

**Acceptance criteria**
- [ ] Confirm list/search/get-by-id endpoints used by frontend work as expected
- [ ] Document key Product fields (name/price/image/description/etc.)
- [ ] Identify duplicate route definitions or conflicts (log them in the issue/PR)

---

## Role 5 — Reviews + Price Alerts + Cron/Email readiness (Backend)

**Title:** Reviews + price alert features audit + email/cron setup notes  
**Assignee:** Mubarek Adem  
**Reviewer:** Aschalew Abayneh  
**Suggested branch:** `feature/backend-reviews-price-alerts`

**Scope**
- `backend/src/controllers/reviewController.js`
- `backend/src/controllers/priceAlertController.js`
- `backend/src/routes/reviewRoutes.js`
- `backend/src/routes/priceAlertRoutes.js`
- `backend/src/models/Review.js`
- `backend/src/models/PriceAlert.js`
- `backend/src/jobs/checkPriceAlerts.js`
- `backend/src/utils/mailer.js`

**Acceptance criteria**
- [ ] Document how to configure Gmail app password (`EMAIL_USER`, `EMAIL_PASS`)
- [ ] Verify cron schedule and behavior are described in docs
- [ ] Endpoints match frontend usage (`/api/alerts`, `/api/reviews`)

---

## Role 6 — Frontend contexts + remove hardcoded API URL (Frontend)

**Title:** Replace hardcoded `http://localhost:5000` with `VITE_API_BASE_URL` (contexts + auth flow)  
**Assignee:** Abel Birhanu  
**Reviewer:** Abel Gezu  
**Suggested branch:** `feature/frontend-api-base-url-contexts`

**Scope**
- `frontend/src/contexts/AuthContext.tsx`
- `frontend/src/contexts/CartContext.tsx`
- `frontend/src/components/ProtectedRoute.jsx`

**Acceptance criteria**
- [ ] Frontend reads API base URL from `import.meta.env.VITE_API_BASE_URL` with a safe default
- [ ] No more hardcoded backend URL in the files above
- [ ] Login/register/me + cart calls still work locally

---

## Role 7 — Frontend UI components: loading/error + API base consistency

**Title:** UI components polish: loading/error states + API base consistency  
**Assignee:** Milkessa Girma    
**Reviewer:** Yaiko Wasihun  
**Suggested branch:** `feature/frontend-components-polish`

**Scope**
- `frontend/src/components/*`
- `frontend/src/components/ui/Card.tsx`

**Acceptance criteria**
- [ ] Components use a single API base constant (or props) instead of hardcoded URLs
- [ ] Add clear loading/error handling where network calls exist
- [ ] Basic UX pass on navbar/profile/cart/preview

---

## Role 8 — Frontend pages + routes verification

**Title:** Page flows + routing verification (landing→search→preview→cart→shipping→reviews)  
**Assignee:** Daniel Birhanu  
**Reviewer:** Abel Birhanu  
**Suggested branch:** `feature/frontend-pages-routing`

**Scope**
- `frontend/src/pages/*`
- `frontend/src/App.tsx`
- `frontend/src/main.tsx`

**Acceptance criteria**
- [ ] All main flows work end-to-end with backend running
- [ ] Any broken routes/links are fixed or logged with screenshots
- [ ] Pages use shared API base URL approach (no new hardcoded localhost)

---

## Role 9 — Recommendation service alignment + packaging

**Title:** Recommendation service: verify endpoint/port + dependency file cleanup  
**Assignee:** Abel Gebru  
**Reviewer:** Asegid Adane  
**Suggested branch:** `fix/recommendation-service-alignment`

**Scope**
- `recommendation/app.py`
- `recommendation/Requirement.txt`
- `recommendation/templates/index.html`
- `recommendation/test.py`
- `backend/src/routes/recommend.js` (verify integration)

**Acceptance criteria**
- [ ] Flask runs on `127.0.0.1:3000` and accepts `POST /recommend`
- [ ] Backend proxy `/api/recommend` works against Flask
- [ ] Recommendation dependency file is standardized (optionally rename to `requirements.txt`) and documented

---

## Role 10 — Repo readiness for advisor (docs + templates + push blockers)

**Title:** Repo readiness: run guide, contribution rules, and “push blockers” cleanup  
**Assignee:** Yaiko Wasihun  
**Reviewer:** Ashenafi Damena  
**Suggested branch:** `chore/repo-readiness`

**Scope**
- Root `README.md` (run instructions update it)
- `.gitignore` / asset policies check and update
- Decide policy for `backend/uploads/**` (commit or ignore)

**Acceptance criteria**
- [ ] Root README explains how to run backend/frontend/recommendation
- [ ] Decide and document whether `backend/uploads/**` should be committed; ensure advisor can run without missing required assets