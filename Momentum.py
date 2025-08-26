import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

m1 = 1.0
m2 = 3.0
v1_initial = 20.0
v2_initial = 2.0
x1_initial = -0.5
x2_initial = 8.0
dt = 0.01
sim_time = 10

left_wall = 0.0
right_wall = 10.0

positions = np.array([x1_initial, x2_initial],dtype=np.float64)
velocities = np.array([v1_initial, v2_initial],dtype=np.float64)
masses = np.array([m1,m2])

radius = 0.2 * np.power(masses, 1/3)

fig, ax = plt.subplots()
ax.set_xlim(left_wall - 1, right_wall +1)
ax.set_ylim(1,-1)
ax.set_aspect('equal')
ax.axis('off')

particles = [
    plt.Circle((positions[0],0), radius[0], fc='red'),
    plt.Circle((positions[1],0),radius[1], fc='blue')
]

for p in particles:
    ax.add_patch(p)

def update(frame):
    global positions, velocities

    positions += (velocities * dt)

    for i in range(2):
        if positions[i] - radius[i] < left_wall:
            velocities[i] *= -1
            positions[i] = left_wall + radius[i]
        elif positions[i] + radius[i] > right_wall:
            velocities[i] *= -1
            positions[i] = right_wall - radius[i]

    distance = abs(positions[0] - positions[1])
    if distance < (radius[0] + radius[1]):
        # Elastische Kollisionsberechnung
        m1, m2 = masses
        v1, v2 = velocities
        
        new_v1 = ((m1 - m2)/(m1 + m2)) * v1 + (2*m2/(m1 + m2)) * v2
        new_v2 = (2*m1/(m1 + m2)) * v1 + ((m2 - m1)/(m1 + m2)) * v2
        
        velocities = np.array([new_v1, new_v2])
        overlap = (radius[0] + radius[1]) - distance
        if velocities[0] > velocities[1]:
            positions[0] += overlap/2
            positions[1] -= overlap/2
        else:
            positions[0] -= overlap/2
            positions[1] += overlap/2
    for i, p in enumerate(particles):
        p.center = (positions[i], 0)
    
    return particles
ani = FuncAnimation(fig,update,frames=int(sim_time/dt),
                    interval=10,
                    blit=True)

plt.show()