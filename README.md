# Mini LMS Dashboard v1.0
Mini LMS Dashboard mô phỏng một hệ thống học trực tuyến đơn giản
(component, props, state, routing, context, Redux Toolkit). 

**Demo:** [Lindemo](https://minilmsdashboard.netlify.app/)

## Tech stack
- React 18 + TypeScript
- Vite
- React Router DOM (nested routing, protected routes)
- Redux Toolkit (auth, courses, favorites, async thunk)
- Tailwind CSS v4

## Tính năng chính
- **Public**: Home, danh sách khóa học, chi tiết khóa học (route động `/courses/:id`), Favorites, Login
- **Private** (cần đăng nhập): Dashboard tổng quan, "Khóa học của tôi", bảo vệ bằng PrivateRoute
- **Global state**: Favorite courses đồng bộ real-time qua toàn app bằng Redux Toolkit
- **Data flow**: giả lập fetch bất đồng bộ (loading/success/error state) bằng `createAsyncThunk`

## Chạy App
```bash
git clone <link-repo>
npm install
npm run dev

truy cập  vào localhost sau khi un dev: (http://localhost:5173/)
```