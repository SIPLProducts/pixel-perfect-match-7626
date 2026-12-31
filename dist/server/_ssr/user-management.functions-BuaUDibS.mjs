import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { t as createSsrRpc } from "./createSsrRpc-CxvqnHaw.mjs";
import { C as inviteSchema, F as permissionUpdateSchema, I as requireAppAuth, L as requireSupabaseAuth, R as resendSchema, U as setActiveSchema, Y as updateUserSchema, d as createUserSchema, h as editUserDetailsSchema, x as firstLoginPasswordSchema } from "./app-auth-_TJFnUwS.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/user-management.functions-BuaUDibS.js
var readUserScopeChoices = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("420041890b8574014a1f8c15cc8d257517b0466b62e4b3a1e43e095636cfb91d"));
var listUsers = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("86f2c5cf2a14c535cdc76172fd165dd4948b5f1a833a18de20224284cbf5c9ff"));
createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => inviteSchema.parse(input)).handler(createSsrRpc("a2b1ffbca87ca3eab65e4c789c238c4f014039dc86079812586b3a05824b4cfd"));
var resendInvite = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => resendSchema.parse(input)).handler(createSsrRpc("348b38a48d6f6349f6f4da69a26d7ea7225fc2fca46437a24eda1cc514ad9374"));
createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateUserSchema.parse(input)).handler(createSsrRpc("9edcda20a56dde7a6f83c7625fe33acd9adb7ff896ad4da1c720f378bfaad683"));
var deleteUser = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => resendSchema.parse(input)).handler(createSsrRpc("a876e7b879d17b41d710fe7f739e4ef86943e71f4e9082c474de94dfccc4068f"));
var setUserActive = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => setActiveSchema.parse(input)).handler(createSsrRpc("1a492e183e440964dde0e2b0139181409a79cf8db856c611d3acaedee4513f04"));
/** Looks up an active Plant / Department in the caller's own workspace; null when not selected. */
/**
* Creates a brand-new account with an administrator-chosen initial password.
* Existing accounts are never modified: an email already in use is rejected before anything is written.
* If any later step fails (including ambiguous/timeout failures), every row keyed by the newly created
* user ID in this workspace is removed and then that new account is deleted.
*/
var createUser = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => createUserSchema.parse(input)).handler(createSsrRpc("77bcf32cd21880ecbd307cd9201bfc3a3703d712cb4c898da03bf7b818e0dc1f"));
/** Status for the first-login screen; uses the plain session check so flagged users can reach it. */
var passwordChangeStatus = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("d2294aef44b9302829fe9d4a363848fcca71cfd8bb3033596ad0a494aa4877ad"));
/** Sets the user's own password and clears the server-only flag. Only flagged accounts may use it. */
var completeFirstLoginPassword = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => firstLoginPasswordSchema.parse(input)).handler(createSsrRpc("f3ce2e56157f27047b15ec933db564311dcfafaa7ee8f31f2d9157eecf265af4"));
var saveScreenPermissions = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => permissionUpdateSchema.parse(input)).handler(createSsrRpc("71f6a9c06c86167c2a572fb70d9a35e34ca1b5600d64b050f4ea28308578202d"));
var updateUserDetails = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => editUserDetailsSchema.parse(input)).handler(createSsrRpc("d06ffa6c9d374d5910e4aa448152926fe0db0ef26260f9d093ef037148fd5b11"));
//#endregion
export { passwordChangeStatus as a, saveScreenPermissions as c, listUsers as i, setUserActive as l, createUser as n, readUserScopeChoices as o, deleteUser as r, resendInvite as s, completeFirstLoginPassword as t, updateUserDetails as u };
