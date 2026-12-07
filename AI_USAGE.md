# AI usage log

## Week 1

1. Tool(s):

- ChatGPT and Visual Studio Code.

2. What I asked for:

- Help me create the basic CampusEats interface,including the Header,Footer, VendorCard and MenuItemCard components.

3. What I kept, changed or rejected, and why:

- I kept the component-based structure and adjusted the CSS to make the interface simple,clean and consistent.

4. One thing the AI got wrong and how I fixed it:

- style given by AI not too consistent compared the interface given in side,so i ask AI to re-code.

## Week 2

1. Tool(s):

- ChatGPT and Visual Studio Code.

2. What I asked for:

- Help me pass data using props,display menu items using .map(),manage state using useState and handle button click events.

3. What I kept,changed or rejected, and why:

- I kept the reusable MenuList and MenuItemCard components and used props to pass menu data and event handlers between components.

4. One thing the AI got wrong and how I fixed it:

- Some component props did not match my existing code.I corrected the prop names and checked that the menu items displayed correctly.

## Week 3

1. Tool(s):

- ChatGPT and Visual Studio Code

2. What I asked for:

- Help me implement the cart functionality,including changing item quantities and removing items.
- Help me fetch vendor data from public/api/vendors.json using useEffect, including loading and error handling.
- Help me implement the Favourite Items feature based on the last digit of my matric number (3).

3. What I kept, changed or rejected, and why:

- I kept the React component structure, including App.jsx,MenuList.jsx and MenuItemCard.jsx.
- I implemented the Favourite Items feature by storing favourite item IDs in an array in App.jsx.
- I adjusted the CSS to display three menu cards in one row and added borders, rounded corners, and shadows.

4. One thing the AI got wrong and how I fixed it:

- The AI initially suggested CSS and component code without checking all my existing styles and props.I had to adjust the code to match my existing project so that the menu cards displayed correctly.

## Week 4

1. Tool(s):

- ChatGPT and Visual Studio Code

2. What I asked for:

- Help me implement useLocalStorage.js and useVendors.js custom hooks to manage data persistence and vendor data fetching.

- Implement Cart Context using CartContext,CartProvider.jsx and useCart.js to share cart,orders and favourite data.

- Help me implement React Router to create separate pages,including HomePage,VendorPage,CartPage,OrdersPage, FavouritesPage and NotFoundPage.

3. What I kept, changed or rejected, and why:

-I kept the custom hooks,Context API and React Router implementation because they make the code more reusable and easier to manage.

- I moved the cart,orders and favourites states into CartProvider.jsx so that different components could access the shared data without passing many props.

- I change my CSS from my own adjustment to CSS provided in Italeem.

4. One thing the AI got wrong and how I fixed it:

- The code suggested by AI did not fully match my existing file structure and component implementation.I provided my actual code and asked AI to correct the functions,props and imports to ensure everything worked properly.

## Week 5

1. Tool(s):

- ChatGPT and Visual Studio Code.

2. What I asked for:

- Help me implement Firebase Authentication,including user registration,login,Google login and logout.
- I also asked for help to reimplementing user-specific Favourite Items so that each user can save and manage their own favourite items.

3. What I kept, changed or rejected, and why:

- I kept the Firebase Authentication structure and the user-specific local storage approach.
- I kept the existing cart and order functionality unchanged.

4. One thing the AI got wrong and how I fixed it:

- I updated the useLocalStorage hook to handle key changes so that each user could access their own saved favourites after logging in or refreshing the page.

## Week 6

1. Tool(s):

- ChatGPT and Visual Studio Code.

2. What I asked for:

- How to use onSnapshot() to display real-time updates.
- How to implement order creation,pickup time updates,order cancellation and favourite items.

3. What I kept, changed or rejected, and why:

- I kept my existing cart functionality and changed the favourite storage from localStorage to Firestore.
- I used onSnapshot() to listen for real-time changes to vendors, menu items, orders, and favourite items.

4. One thing the AI got wrong and how I fixed it:

- Initially, the AI assumed that menu items were stored inside the vendor documents. However, my project stores menu items in separate Firestore subcollections. I corrected the code to subscribe to each vendor's menu subcollection so that favourite items could be displayed correctly.

## Week 7

1. Tool(s):

- ChatGPT and Visual Studio Code.

2. What I asked for:

- Help me implement user roles, vendor applications, admin approval, vendor dashboard, order management and Firestore Security Rules for the CampusEats project.

3. What I kept, changed or rejected, and why:

- Help me implement user roles, vendor applications, admin approval, vendor dashboard, order management and Firestore Security Rules for the CampusEats project.

3. What I kept, changed or rejected, and why:

I kept the suggested component structure and Firestore functions, including RoleRoute, DashboardPage, VendorOrders and MenuManager. I adjusted the code to match my existing Week 6 project and tested the features using student, vendor and admin accounts. I also kept the Firestore Security Rules to protect user profiles, vendors, menus, orders and favourite items.

4. One thing the AI got wrong and how I fixed it:

- The AI helped me update the order system, but an old cart item did not contain the required vendorName field. This caused an error when placing an order. I fixed it by removing the old cart item and adding the menu item again from the updated vendor page. After that, the order was saved successfully in Firestore.

## Week 8

1. Tool(s):

- ChatGPT and Visual Studio Code.

2. What I asked for:

- Help me improve React performance using memo, useCallback, useMemo and lazy loading.

- Help me configure Vitest and React Testing Library and create tests for checkout validation, MenuItemCard, ProtectedRoute and my Favourite Items feature.

- Help me implement and test the Favourite Items feature using a pure function in src/features.js.

3. What I kept, changed or rejected, and why:

- I kept the suggested performance improvements, testing structure and Firebase Hosting configuration because they followed the Lab 8 requirements. I also used the pure function to handle Favourite Items logic and integrated it with Firestore through CartProvider.Lastly, I tested the changes and checked that the existing cart, favourite and ordering functions still worked correctly.

4. One thing the AI got wrong and how I fixed it:

Initially, the test scripts were placed outside the scripts object in package.json. I fixed this by moving them inside the scripts object so that npm could recognise and run the test commands correctly.
