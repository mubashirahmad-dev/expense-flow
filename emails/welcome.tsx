import * as React from 'react';

import {
	Body,
	Container,
	Head,
	Heading,
	Html,
	Img,
	Link,
	Preview,
	Section,
	Tailwind,
	Text,
} from '@react-email/components';

import { BASE_URL, GITHUB_URL, SITE_URL, TWITTER_URL } from 'lib/urls';

import Footer from './footer';
import Footnote from './footnote';

export default function WelcomeEmail() {
	return (
		<Html>
			<Tailwind>
				<Head />
				<Preview>Welcome to Expense-Flow</Preview>
				<Body className="bg-white my-auto mx-auto font-sans">
					<Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] w-[465px]">
						<Section className="mt-[22px]">
							<Img src={`${BASE_URL}/icons/logo.png`} width="50" height="50" alt="Logo" className="block m-auto" />
						</Section>
						<Heading className="text-black text-[24px] font-normal text-center p-0 mb-[24px] mt-[12px] mx-0">
							Welcome to Expense-Flow
						</Heading>
						<Text className="text-black text-[14px] leading-[24px]">
							Hi, I{"'"}m mrjanjua, creator of the Expense-Flow, an open-source app to deliver financial clarity through
							spending analysis. We are excited to have you on board.
						</Text>
						<Text className="text-black text-[14px] leading-[24px]">Here is how you can get started:</Text>

						<Text className="m-1">
							1. Watch this{' '}
							<Link href="#" target="_blank" className="underline">
								demo video <span className="text-red-600">* NO VIDEO YET*</span>
							</Link>{' '}
							to know how its done in Expense-Flow.
						</Text>
						<Text className="m-1">
							2. Star our{' '}
							<Link href={GITHUB_URL} target="_blank" className="underline">
								Github
							</Link>{' '}
							repository.
						</Text>
						<Text className="m-1">
							3. Follow us on{' '}
							<Link href={TWITTER_URL} target="_blank" className="underline">
								Twitter
							</Link>
							.
						</Text>
						<Text className="m-1">4. Finally, spread some word about us.</Text>

						<Link
							href={SITE_URL}
							className="bg-[#000000] mt-2 inline-block p-2.5 px-3 rounded-md text-white text-[12px] font-medium no-underline text-center"
						>
							Get started
						</Link>

						<Footnote />
						<Footer />
					</Container>
				</Body>
			</Tailwind>
		</Html>
	);
}
