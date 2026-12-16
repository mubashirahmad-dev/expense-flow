import React, { CSSProperties } from 'react';

const ExpenseFlowLoader = ({ showText = true, size = 100 }) => {
	const containerStyle: CSSProperties = {
		width: `${size}px`,
		height: `${size}px`,
		position: 'relative',
	};

	const waveBaseStyle: CSSProperties = {
		position: 'absolute',
		borderRadius: '50%',
		border: `${size * 0.04}px solid transparent`,
		animation: 'rotate 1.5s linear infinite',
	};

	const wave1Style: CSSProperties = {
		...waveBaseStyle,
		width: '100%',
		height: '100%',
		borderTopColor: '#0091cd',
		animationDelay: '0s',
	};

	const wave2Style: CSSProperties = {
		...waveBaseStyle,
		width: '80%',
		height: '80%',
		top: '10%',
		left: '10%',
		borderRightColor: '#006699',
		animationDelay: '0.2s',
	};

	const wave3Style: CSSProperties = {
		...waveBaseStyle,
		width: '60%',
		height: '60%',
		top: '20%',
		left: '20%',
		borderBottomColor: '#8dc63f',
		animationDelay: '0.4s',
	};

	const wave4Style: CSSProperties = {
		...waveBaseStyle,
		width: '40%',
		height: '40%',
		top: '30%',
		left: '30%',
		borderLeftColor: '#5b9140',
		animationDelay: '0.6s',
	};

	// Increased the bottom spacing from -0.4 to -0.6 for more gap
	const nameStyle: CSSProperties = {
		position: 'absolute',
		bottom: `-${size * 0.4}px`,
		width: '100%',
		textAlign: 'center',
		fontFamily: 'Arial, sans-serif',
		fontWeight: 'bold',
		color: '#006699',
		fontSize: `${size * 0.16}px`,
		whiteSpace: 'nowrap',
	};

	return (
		<>
			<style>
				{`
          @keyframes rotate {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}
			</style>
			<div style={containerStyle}>
				<div style={wave1Style}></div>
				<div style={wave2Style}></div>
				<div style={wave3Style}></div>
				<div style={wave4Style}></div>
				{showText && <div style={nameStyle}>EXPENSE FLOW</div>}
			</div>
		</>
	);
};

export default ExpenseFlowLoader;
