import ExpenseFlowLoader from './loader';

export default function MainLoader() {
	return (
		<div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">
			<ExpenseFlowLoader size={120} showText={true} />
		</div>
	);
}
