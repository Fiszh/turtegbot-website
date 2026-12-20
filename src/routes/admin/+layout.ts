import { error } from '@sveltejs/kit';
import { get } from 'svelte/store';
import { myUser, authInitialized } from '$lib/stores/userStore';
import { hasAnyInNamespace } from '$lib/stores/permissions';

export function load() {
	const canAccessNamespace = get(hasAnyInNamespace);
	const isAuthorized =
		get(authInitialized) &&
		!!get(myUser) &&
		(canAccessNamespace('moderation') || canAccessNamespace('admin'));

	if (!isAuthorized) {
		error(404, 'fake_notfound');
	}
}
