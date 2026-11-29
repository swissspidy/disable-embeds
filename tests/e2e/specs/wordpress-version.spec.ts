/**
 * Internal dependencies
 */
import { test, expect } from '../fixtures';

/**
 * Makes sure the suite runs against the WordPress version CI asked for.
 *
 * Set `EXPECTED_WP_VERSION` (e.g. `7.2-RC3`) to assert the running version.
 * Without it, the running version is only reported.
 */
test.describe( 'WordPress version', () => {
	test( 'runs the expected WordPress version', async ( { admin, page } ) => {
		await admin.visitAdminPage( 'index.php' );

		const footer = await page.locator( '#footer-upgrade' ).innerText();
		const version = footer.match( /\d+\.\d+(?:\.\d+)?(?:-[\w-]+)?/ )?.[ 0 ];

		// eslint-disable-next-line no-console
		console.log( `Running WordPress ${ version ?? 'unknown' }` );
		test.info().annotations.push( {
			type: 'WordPress version',
			description: version ?? 'unknown',
		} );

		expect( version ).toBeDefined();

		if ( process.env.EXPECTED_WP_VERSION ) {
			expect( version ).toBe( process.env.EXPECTED_WP_VERSION );
		}
	} );
} );
