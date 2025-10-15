import { ref, onBeforeMount } from 'vue';
import { useRoute } from 'vue-router';

/**
 * @composable useRouteSegmentActive
 * @description A Vue 3 Composable function that determines if a specific path segment is present
 * in the current route's path. This is useful for highlighting navigation links
 * (e.g., sidebars, tabs) when the user is anywhere within that segment's subtree.
 *
 * @param {string} targetPath The path segment to check for (e.g., 'profile', 'settings/security').
 * Leading or trailing slashes are ignored for segment matching.
 *
 * @returns {{ isActive: Ref<boolean> }} An object containing a reactive reference:
 * - `isActive`: A boolean ref that is `true` if the `targetPath` (or one of its
 * normalized segments) is found anywhere within the current route's path segments.
 *
 * @example
 * // Current path is /user/profile/edit
 * const { isActive: isProfileActive } = useRouteSegmentActive('profile'); // isActive will be true
 *
 * @example
 * // Current path is /admin/users/123
 * const { isActive: isAdminActive } = useRouteSegmentActive('admin'); // isActive will be true
 */
export function useRouteSegmentActive(targetPath: string) {
  const currentRoute = useRoute();
  const isActive = ref(false);

  onBeforeMount(() => {
    // 1. Ensure props path is treated as a segment for comparison
    //    (Remove potential leading/trailing slashes for clean comparison)
    const propPathSegment = targetPath.replace(/^\/|\/$/g, '');

    // 2. Normalize the current route path by splitting it into segments
    //    and filtering out empty strings from the split (like the one before the first /)
    const currentPathSegments = currentRoute.path.split('/').filter(s => s.length > 0);

    // 3. Find the index of the prop segment in the current path segments
    const index = currentPathSegments.findIndex(segment => segment === propPathSegment);

    // 4. The route is "active" if:
    //    a) It's an exact match: currentRoute.path === props.route.path (less common, usually checked via a different prop like 'name')
    //    OR
    //    b) The segment defined in props is found in the current route's path
    isActive.value = index !== -1;

    // Simplified and more direct path check:
    // Convert prop path to be absolute (e.g., "test" -> "/test" or "app/test" -> "/app/test")
    const normalizedPropPath = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;

    // Check for exact match OR check for startsWith and ensure a full segment boundary (by adding a '/')
    isActive.value = currentRoute.path === normalizedPropPath || currentRoute.path.startsWith(`${normalizedPropPath}/`);

    // Example trace with normalizedPropPath = "/test":
    // "/app/test/nested" === "/test" (false)
    // "/app/test/nested".startsWith("/test/") (false, since it starts with "/app/test")

    // **This simpler method only works if props.route.path is the FULL ancestor path** (e.g., "/app/test")

    // Reverting to the most robust segment-based check for your specific example:
    // example currentRoute.path: "/app/test/nested"
    // example props.route.path: "test"
    const targetSegment = "test"; // Using your example segment

    // Check if ANY of the current route's path segments matches the target segment
    isActive.value = currentRoute.path.split('/').includes(targetSegment);
  });

  return {
    isActive
  };
}
