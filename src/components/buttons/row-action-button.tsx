import {Button, Tooltip} from "@mantine/core";

interface RowActionButtonProps {
    onClick: () => void;
    label: string;
    children: React.ReactNode;
    loading?: boolean;
    color?: string;

}

const RowActionButton = ({ onClick, label, children, loading, color }: React.PropsWithChildren<RowActionButtonProps>) => {
    return (
        <Tooltip
        label={label}
        transitionProps={{ transition: 'pop', duration: 300 }}
    >
        <Button
            loading={loading}
            color={color}
            loaderProps={{ type: 'dots' }}
            size={'compact-md'}
            onClick={onClick}
            aria-label={label}
        >
            {children}
        </Button>
        </Tooltip>);
};

export default RowActionButton;