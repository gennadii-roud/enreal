export const packagesData = [
	{
		description: "Photo Only",
		coverage: [
			{number: "4", price: "1200"},
			{number: "8", price: "1600"},
			{number: "12", price: "2100"},
		],
		includeList: [
			["150+ edited photos", "Delivery within three days", "Travel costs included within Europe",],
			["350+ edited photos", "Delivery within three days", "Travel costs included within Europe",],
			["500+ edited photos", "Delivery within three days", "Travel costs included within Europe"]
		],
		additionalFeatures: [
			{ name: "30 photos in 12 hours", price: [150] },
			{ name: "Extra 2 hours coverage", price: [300] },
			{ name: "Extra shooting day", price: [1200] },
		    { name: "Second photographer", price: [1600] },
		]
	},
	{
		description: "Video Only",
		coverage: [
			{number: "4", price: "1300"},
			{number: "8", price: "1700"},
			{number: "12", price: "2200"},
		],
		includeList: [
			["Vertical reel same day", "1 aftermovie / recap video", "Interviews / testimonials", "Travel costs included within Europe"],
			["Vertical reel same day", "2x aftermovie / recap video", "Interviews / testimonials", "Travel costs included within Europe", "RAW footage on request"],
			["Vertical reel same day", "2x aftermovie / recap video", "Interviews / testimonials", "Travel costs included within Europe", "RAW footage on request"]
		],
		additionalFeatures: [
			{ name: "Drone coverage", price: [300] },
			{ name: "Extra 2 hours coverage", price: [300] },
			{ name: "Extra shooting day", price: [1200] },
		]
	},
	{
		description: "Photo + Video",
		isPopular: true,
		note: "(save €150)",
		coverage: [
			{ number: "4", price: "2350" },
			{ number: "8", price: "3150" },
			{ number: "12", price: "4150" },
		],
		includeList: [
			[
			"150+ edited photos", "Delivery within three days", "Vertical reel same day", "1 aftermovie / recap video", "Interviews / testimonials", "RAW footage on request", "Travel costs included within Europe"
			],
			[
			"350+ edited photos", "Delivery within three days", "Vertical reel same day", "1 aftermovie / recap video", "Interviews / testimonials", "RAW footage on request", "Travel costs included within Europe"

			],
			[
			"500+ edited photos", "Delivery within three days", "Vertical reel same day", "1 aftermovie / recap video", "Interviews / testimonials", "RAW footage on request", "Travel costs included within Europe"

			]
		],
		additionalFeatures: [
			{ name: "Drone coverage", price: [300] },
			{ name: "30 photos in 12 hours", price: [150] },
			{ name: "Extra 2 hours coverage", price: [600] },
			{ name: "Extra shooting day", price: [2400] },
			{ name: "Second photographer", price: [1600] },
		]
	},
	{
		description: "Custom",
		label: "Price on Request",
		message: "Custom event coverage adapted to your needs, schedule, and goals.",
		coverage: [],
		includeList: [],
		additionalFeatures: []
	}
]