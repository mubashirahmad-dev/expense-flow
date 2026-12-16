import LayoutHeader from 'components/layout/header';

import Account from './account';
import DeleteAccount from './delete-account';
import Plans from './plans';
// import Theme from './theme';
import Usage from './usage';

export default async function Page() {
	return (
		<>
			<LayoutHeader title="Settings" />
			<div className="container overflow-x-auto mx-auto py-8 px-4">
				<div className="max-w-4xl mx-auto space-y-8">
					<h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
						Account Settings
					</h1>
					<Account />
					{/* <Theme /> */}
					<Usage />
					<Plans />
					<DeleteAccount />
				</div>
			</div>
		</>
	);
}
