# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

- Imperative UI means manually changing HTML elements using DOM code. Declarative UI means describing how the UI should look and React updates it based on the data and state.

2. Why must a component name start with a capital letter?

- React uses capital letters to identify custom components. Lowercase names are treated as HTML elements.

3. What does a fragment <>...</> do, and why not just use a <div>?

- A fragment allows multiple elements to be returned together without adding an extra HTML element to the page.

4. Name one benefit of splitting the UI into small components.

- It makes the code easier to understand and debug.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page.Name the functions in your own code that run, and say why you never call setOrders yourself.

- Whenever I click on the Place Order button, the CheckoutForm component invokes the handlePlaceOrder() function in the CartPage.jsx file. This function makes a call to the placeOrders() function from orders.js and stores the order information into the Firestore orders collection. This function creates separate orders using the writeBatch() method whenever there are multiple vendor items in the cart. Once the batch is committed, the cart is cleared and the app moves to the Orders page. The useMyOrders() hook invokes the subscribeToMyOrders() function on the Orders page and this function listens to the order collection using the onSnapshot() method. Upon receiving the new order from the Firestore, the state is updated by the snapshot callback and this order is rendered by the React app.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

- The orders collection is at the top level because orders placed by different vendors need to be stored in a single collection. Every order has the studentUid field, which makes it easy for the app to make queries about the orders of a particular student. Order information includes vendorName,items and prices, rather than relying solely on document IDs, as this ensures that even when the vendor’s name or the menu items are changed,the order information will remain the same. Furthermore,it gives insight into what the student ordered back then.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

- The one that suits me best is Favourite Items since my last digit in my matric number is 3. The favourite details will be found at the Firestore path of favourites/{uid}, where {uid} refers to the UID of the logged-in user. The document has an array called itemIds that keeps the IDs of the favourite menu items. To get the ID of the favourite items, I use subscribeToFavourites() in favourites.js through the method onSnapshot().
  onData(snapshot.exists() ? (snapshot.data().itemIds ?? []) : []);
  arrayUnion method is used to add a favourite object while arrayRemove is used to remove an object. It allows the list of favourites to be updated in real-time in different browsers of the same logged-in user.

4. Bug Encountered and Fix

- I experienced an issue where favourite items were successfully saved to Firestore but they did not show up on the Favourites page. The reason for this was that in FavouritesPage.jsx, I was subscribing to menu items in vendor.menu but my menu items were stored in different subcollections in Firestore. To solve this problem, I called the subscribeToMenu()y method, which subscribed to menu items in the menu subcollection of the respective vendor.

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

- match /menu/{itemId} {
  allow read: if true;

        allow write: if isAdmin()
          || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
      }

- The menu security rule allows everyone to read menu items because allow read: if true does not require authentication. However, only an admin or the owner of the shop can add, update, or delete menu items. The isAdmin() function checks whether the logged in user has an admin role. The signedIn() function makes sure that the user is authenticated, while vendorOwner(vendorId) == request.auth.uid checks whether the user is the actual owner of that shop. Therefore, students and other users cannot modify menu items because they are not admins or the shop owners.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

- Users
  Who can read : The account owner and admin.
  Who can write : The account owner can create their student profile and update it without changing their role. Admin can update and delete user documents.

- Vendors
  Who can read : Everyone can read approved vendors. The owner and admin can also read their vendor documents.
  Who can write : Admin can create, update and delete vendor documents. An authenticated user can create a shop application. The owner can update their own shop details without changing the owner or approval status.

- Menu
  Who can read : Everyone
  Who can write : Admin and the owner of the shop can add, update and delete menu items.

- Orders
  Who can read : The student who placed the order, the vendor owner and admin
  Who can write : A student can create their own order. The student can update the pickup time or cancel their own order while its status is Received. The vendor owner can update the order status.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

- Hiding vendor buttons in React is not enough because it only changes what users can see on the screen. A student may still try to modify the menu price using browser developer tools or by sending a direct request to Firebase. React frontend checks are not a secure way to protect database information. Firestore Security Rules provide the actual protection because they check the user's authentication, role and shop ownership before allowing a write operation. In my project, only an admin or the actual shop owner can modify menu items. Therefore, even if a student tries to change a menu price without using the vendor interface, Firestore rejects the unauthorized request.

# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

- I created four test files using Vitest and React Testing Library. The tests include checkout validation, MenuItemCard, ProtectedRoute and My Favourite Items. The checkout validation tests check user inputs, empty fields and invalid pickup times, which can catch errors in form validation. The MenuItemCard tests check item details, the "Add to Cart" button and sold-out items, which can catch incorrect item information or button behaviour. The ProtectedRoute tests check access for guest and logged-in users, which can catch unauthorised access to protected pages. The Favourite Items tests check adding, removing and toggling items, which can catch errors in favourite item management. All 11 tests passed successfully.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix

- I published CampusEats using Firebase Hosting. First, I configured Firebase Hosting with the dist folder as the public directory and enabled the rewrite rule for the single-page application in firebase.json. I also configured the Firestore rules and added the deploy command in the package.json file. After that, I executed the npm run deploy command to build and deploy my application using Firebase Hosting. During the build process, Vite warned me that the main JavaScript chunk was larger than 500 kB. To improve code splitting, I applied lazy loading to the Dashboard, Admin and Seed pages to separate their JavaScript chunks. The deployment was successful and I tested the live website.

Live URL: https://campuseats-2416723.web.app

3. One decision from Weeks 5–8 you would make differently now, and why.

- One decision that I would change is planning the testing process earlier in the development stage. I spent more time developing application features than planning how to test them. Therefore, I had to configure Vitest and write several tests towards the end of development. If I could go back in time, I would develop tests while building each component and feature of the application. This would help me identify errors earlier, make debugging easier and ensure that new changes do not break existing features.
