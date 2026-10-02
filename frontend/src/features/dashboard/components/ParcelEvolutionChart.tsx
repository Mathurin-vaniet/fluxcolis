import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface ParcelEvolution {
    pending: number;
    inTransit: number;
    delivered: number;
    cancelled: number;
}

const STATUS_LABELS: Record<string, string> = {
    pending: "En attente",
    inTransit: "En transit",
    delivered: "Livrés",
    cancelled: "Annulés"
}


export const ParcelEvolutionChart = ({
    pending,
    inTransit,
    delivered,
    cancelled
}: ParcelEvolution) => {

    const data = [
        {
            status: STATUS_LABELS.pending, // Affiche directement "En attente"
            colis: pending,
        },
        {
            status: STATUS_LABELS.inTransit, 
            colis: inTransit,
        },
        {
            status: STATUS_LABELS.delivered, 
            colis: delivered,
        },
        {
            status: STATUS_LABELS.cancelled, 
            colis: cancelled,
        },
    ];

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center">
                <h2 className="text-sm font-semibold text-slate-700 pb-2">
                    Évolution des colis
                </h2>
            </div>

            <div className="h-40 w-full shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 10,
                            left: -15,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient
                                id="parcelEvolutionFill"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#2563eb"
                                    stopOpacity={0.25}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#2563eb"
                                    stopOpacity={0.02}
                                />

                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            vertical={false}
                            strokeDasharray="3 3"
                            className="stroke-muted"
                        />
                        <XAxis
                            dataKey="colis"
                            axisLine={false}
                            tickLine={false}
                            tickMargin={12}
                            tick={{
                                fontSize: 11,
                            }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            allowDecimals={false}
                            tick={{
                                fontSize: 11,
                            }}
                        />

                        <Tooltip
                            contentStyle={{
                                borderRadius: "10px",
                                border: "1px solid hsl(var(--border))",
                                backgroundColor: "hsl(var(--background))",
                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                            }}
                            labelStyle={{
                                fontWeight: 600,
                            }}
                            formatter={(value) => [
                                `${Number(value).toLocaleString("fr-FR")} colis`,
                                "Total",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="colis"
                            stroke="#2563eb"
                            strokeWidth={3}
                            fill="url(#parcelEvolutionFill)"
                            dot={{
                                r: 4,
                                fill: "#2563eb",
                                strokeWidth: 0,
                            }}
                            activeDot={{
                                r: 6,
                                strokeWidth: 2,
                                stroke: "#ffffff",
                            }}
                        />
                    </AreaChart>

                </ResponsiveContainer>
            </div>
        </div>
    )
}