'use client';

import { Fragment } from 'react';

import { Dialog, Transition } from '@headlessui/react';
import { useMediaQuery } from 'hooks/use-media-query';
import { X } from 'lucide-react';

import { Drawer, DrawerContent, DrawerHeader, DrawerOverlay, DrawerTitle } from 'components/ui/drawer';

import { cn } from 'lib/utils';

interface ModalProps {
	show: boolean;
	title: string;
	children: any;
	onHide: () => void;
	someRef: any;
	width?: string;
}

export default function Modal({ show, title, children, onHide, someRef, width }: ModalProps) {
	const isDesktop = useMediaQuery('(min-width: 768px)');

	return (
		<>
			{isDesktop ? (
				<Transition appear show={show} as={Fragment}>
					<Dialog initialFocus={someRef} open={show} as="div" className="relative z-20" onClose={onHide}>
						<Transition.Child
							as={Fragment}
							enter="ease-out duration-500"
							enterFrom="opacity-0 sm:translate-y-0 sm:scale-100"
							enterTo="opacity-100 translate-y-0 sm:scale-100"
							leave="ease-out duration-100"
							leaveFrom="opacity-100"
							leaveTo="opacity-0"
						>
							<div className="fixed inset-0 bg-black bg-opacity-10 backdrop-blur" />
						</Transition.Child>
						<div className="fixed inset-0 overflow-y-auto">
							<div className="flex min-h-full items-center justify-center text-center">
								<Transition.Child
									as={Fragment}
									enter="ease-out duration-300"
									enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
									enterTo="opacity-100 translate-y-0 sm:scale-100"
									leave="ease-out duration-100"
									leaveFrom="opacity-100"
									leaveTo="opacity-0"
								>
									<Dialog.Panel
										className={cn(
											`fixed bottom-0 w-full transform overflow-hidden bg-background p-4 text-left align-middle shadow-lg transition-all sm:static ${width ? width : `sm:max-w-md`} sm:rounded-lg sm:border sm:border-border`,
											'bg-white'
										)}
									>
										<Dialog.Title as="h2" className="flex items-center justify-between px-1 py-2">
											<span className="text-xl font-semibold bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
												{title}
											</span>
											<button
												onClick={onHide}
												className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-all duration-200 focus:outline-none hover:bg-red-500 hover:text-white"
											>
												<X className="h-5 w-5" />
											</button>
										</Dialog.Title>
										<div className="mt-1">{children}</div>
									</Dialog.Panel>
								</Transition.Child>
							</div>
						</div>
					</Dialog>
				</Transition>
			) : (
				<Drawer open={show}>
					<DrawerOverlay onClick={onHide} />
					<DrawerContent className="bg-white">
						<DrawerHeader className="text-left border-b border-gray-100">
							<DrawerTitle>
								<span className="text-xl font-semibold bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
									{title}
								</span>
							</DrawerTitle>
							<button
								onClick={onHide}
								className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-all duration-200 hover:bg-red-500 hover:text-white focus:outline-none"
							>
								<X className="h-5 w-5" />
							</button>
						</DrawerHeader>
						<div className="pl-2 pr-2">{children}</div>
					</DrawerContent>
				</Drawer>
			)}
		</>
	);
}
