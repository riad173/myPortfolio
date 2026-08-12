import { WindowControls } from '#components';
import { techStack } from '#constants';
import WindowWrapper from '#hoc/WindowWrapper'
import { Check, Flag } from 'lucide-react';
import React from 'react'

const Terminal = () => {
    return (
        <>
            <div id='window-header'>
                <WindowControls target="terminal" />
                <h2>Tech Stack</h2>
            </div>

            <div className='techstack'>
                <p>
                    <span>@riad % </span>
                    show tech stack
                </p>

                <div className='label'>
                    <p className='w-32'>Category</p>
                    <p>Technologies</p>
                </div>

                <ul className='content'>
                    {
                        techStack.map(({ category, items }) => (
                            <li key={category} className='grid grid-cols-[20px_128px_1fr] gap-3 items-start'>
                                <Check className='check' size={20} />
                                <h3>{category}</h3>
                                <ul className='flex flex-wrap gap-x-2 min-w-0'>
                                    {items.map((item, i) => (
                                        <li key={i}>{item}{i < items.length - 1 ? "," : ""}</li>
                                    ))}
                                </ul>
                            </li>
                        ))
                    }
                </ul>

                <div className='footnote'>
                    <p>
                        <Check size={20} /> 10 of 10 stacks loaded successfully (100%)
                    </p>

                    <p className='text-black'>
                        <Flag size={15} fill='black' />
                        Render time: 6ms
                    </p>
                </div>
            </div>
        </>
    )
}

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;